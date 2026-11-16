import type { AnchorHTMLAttributes, ReactNode } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "solid" | "ghost";
  children: ReactNode;
};

const base = "label pressable group inline-flex h-12 items-center justify-center gap-2.5 px-6";

const variants = {
  // Ivoire plein ; le laiton au survol.
  solid: "bg-ivory text-noir hover:bg-champagne",
  ghost: "border border-ivory/25 text-ivory hover:border-ivory/60 hover:bg-ivory/[0.04]",
};

/** Bouton-lien : un verbe et ce que l'on obtient. Enfoncement au clic. */
export function ButtonLink({ variant = "solid", className = "", children, ...props }: Props) {
  return (
    <a {...props} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </a>
  );
}

/** Flèche (icône tracée, 16 px, trait 1,5). Glisse de 2 px au survol du lien parent. */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5 ${className}`}
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}
