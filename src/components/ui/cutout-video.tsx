"use client";

import { useEffect, useRef } from "react";

export type CutoutVideoSource = {
  /** Vidéo « côte à côte » : couleur à gauche, transparence (alpha) à droite. */
  src: string;
  /** Version allégée pour les petits écrans. */
  mobileSrc?: string;
  /** Première image détourée (WebP transparent), affichée avant la lecture. */
  poster: string;
  /** Image fixe détourée (animations réduites / navigateur sans WebGL). */
  still: string;
  /** Versions allégées des deux images, pour les petits écrans. */
  mobilePoster?: string;
  mobileStill?: string;
  /** Dimensions de l'image détourée (réserve la place avant le chargement). */
  width: number;
  height: number;
  /** Début de la boucle, en secondes : l'introduction n'est jouée qu'une fois. */
  loopStart: number;
};

type Props = CutoutVideoSource & { className?: string; alt: string };

const VERTEX = `
attribute vec2 p;
varying vec2 uv;
void main() {
  uv = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5);
  gl_Position = vec4(p, 0.0, 1.0);
}`;

/**
 * Garde-fou de fluidité : après quelques images d'échauffement, le coût de
 * chaque image sur le fil principal est mesuré. Trois images au-dessus du
 * seuil suffisent à abandonner la vidéo ; douze images mesurées sans cela
 * la valident.
 */
const WARMUP_FRAMES = 2;
const SAMPLE_FRAMES = 12;
const MAX_SLOW_FRAMES = 3;
const MAX_DRAW_MS = 12;

// Couleur dans la moitié gauche, alpha dans la moitié droite ; sortie prémultipliée.
const FRAGMENT = `
precision mediump float;
uniform sampler2D frame;
varying vec2 uv;
void main() {
  vec3 color = texture2D(frame, vec2(uv.x * 0.5, uv.y)).rgb;
  float alpha = texture2D(frame, vec2(0.5 + uv.x * 0.5, uv.y)).r;
  alpha = clamp((alpha - 0.03) / 0.94, 0.0, 1.0);
  gl_FragColor = vec4(color * alpha, alpha);
}`;

/**
 * Vidéo détourée (fond transparent), rendue en WebGL.
 * L'image détourée (`poster`) est dans le HTML et s'affiche tout de suite ;
 * la vidéo n'est demandée qu'une fois la page chargée, puis prend le relais.
 * L'introduction est jouée une fois, puis la boucle repart de `loopStart`.
 * Lecture suspendue hors écran ; image fixe si les animations sont réduites
 * ou si l'économie de données est activée.
 */
export function CutoutVideo({ src, mobileSrc, poster, still, mobilePoster, mobileStill, width, height, loopStart, className = "", alt }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const sourceRef = useRef<HTMLSourceElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const video = videoRef.current!;
    const img = imgRef.current!;

    const showStill = () => {
      if (sourceRef.current) sourceRef.current.srcset = mobileStill ?? still;
      img.src = still;
      img.style.opacity = "1";
      canvas.style.opacity = "0";
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      showStill();
      return;
    }
    // Économie de données : l'image détourée reste, la vidéo n'est pas téléchargée.
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;

    const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) {
      showStill();
      return;
    }

    // ── Programme WebGL ──
    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    // Garde-fou : si le rendu est trop lent (pas d'accélération graphique,
    // appareil modeste), la vidéo est abandonnée au profit de l'image fixe,
    // avant d'avoir été montrée.
    let frames = 0;
    let slowFrames = 0;
    let slowest = 0;
    let tooSlow = false;
    let shown = false;
    let observer: IntersectionObserver | null = null;
    const draw = () => {
      if (video.readyState < 2 || tooSlow) return;
      const before = performance.now();
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (frames < WARMUP_FRAMES + SAMPLE_FRAMES) {
        const cost = performance.now() - before;
        frames += 1;
        if (frames > WARMUP_FRAMES) {
          slowest = Math.max(slowest, cost);
          // Une image trois fois plus lente que le seuil suffit à trancher.
          if (cost > MAX_DRAW_MS) slowFrames += cost > MAX_DRAW_MS * 3 ? MAX_SLOW_FRAMES : 1;
          if (slowFrames >= MAX_SLOW_FRAMES) {
            wrap.current?.setAttribute("data-draw", `slow (${slowest.toFixed(0)} ms)`);
            tooSlow = true;
            stop();
            release();
            showStill();
            return;
          }
        }
        if (frames === WARMUP_FRAMES + SAMPLE_FRAMES) {
          wrap.current?.setAttribute("data-draw", `ok (${slowest.toFixed(1)} ms)`);
          // Rendu fluide : la vidéo reprend au début (l'image affichée
          // jusque-là est sa première image) et le canvas prend le relais.
          video.currentTime = 0;
        }
        return;
      }
      if (!shown) {
        shown = true;
        canvas.style.opacity = "1";
        img.style.opacity = "0";
      }
    };

    // ── Boucle de rendu : une texture par image vidéo ──
    type FrameVideo = HTMLVideoElement & {
      requestVideoFrameCallback?: (cb: () => void) => number;
      cancelVideoFrameCallback?: (id: number) => void;
    };
    const v = video as FrameVideo;
    let handle = 0;
    let running = false;
    const tick = () => {
      if (!running) return;
      draw();
      // Fin de la boucle : retour au début de la boucle (avant l'arrêt, sans à-coup).
      if (video.duration && video.currentTime >= video.duration - 0.12) video.currentTime = loopStart;
      handle = v.requestVideoFrameCallback ? v.requestVideoFrameCallback(tick) : requestAnimationFrame(tick);
    };
    const start = () => {
      if (running || tooSlow) return;
      running = true;
      video.play().catch(() => {});
      tick();
    };
    const stop = () => {
      running = false;
      video.pause();
      if (v.cancelVideoFrameCallback) v.cancelVideoFrameCallback(handle);
      else cancelAnimationFrame(handle);
    };
    const release = () => {
      observer?.disconnect();
      video.removeAttribute("src");
      video.load();
    };
    const onEnded = () => {
      video.currentTime = loopStart;
      video.play().catch(() => {});
    };
    video.addEventListener("ended", onEnded);

    const onReady = () => draw();
    video.addEventListener("loadeddata", onReady);

    // La vidéo passe après le chargement de la page : elle ne retarde ni le
    // texte, ni l'image détourée, ni l'interactivité.
    let timer = 0;
    const load = () => {
      timer = window.setTimeout(() => {
        video.src = mobileSrc && window.matchMedia("(max-width: 767px)").matches ? mobileSrc : src;
        observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
        observer.observe(wrap.current!);
      }, 300);
    };
    if (document.readyState === "complete") load();
    else window.addEventListener("load", load, { once: true });

    return () => {
      window.removeEventListener("load", load);
      window.clearTimeout(timer);
      observer?.disconnect();
      resizeObserver.disconnect();
      stop();
      video.removeEventListener("ended", onEnded);
      video.removeEventListener("loadeddata", onReady);
      video.removeAttribute("src");
      video.load();
    };
  }, [src, mobileSrc, still, mobileStill, loopStart]);

  return (
    <div ref={wrap} className={`relative ${className}`}>
      <picture>
        {mobilePoster && <source ref={sourceRef} media="(max-width: 767px)" srcSet={mobilePoster} />}
        {/* Image détourée (transparence), servie telle quelle : c'est le plus grand élément du premier écran. */}
        <img
          ref={imgRef}
          src={poster}
          alt={alt}
          width={width}
          height={height}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-contain transition-opacity duration-500"
        />
      </picture>
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-500" />
      <video
        ref={videoRef}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
        tabIndex={-1}
        // Source de texture uniquement : 1 px, invisible (le rendu se fait dans le canvas).
        className="pointer-events-none absolute left-0 top-0 h-px w-px opacity-0"
      />
    </div>
  );
}
