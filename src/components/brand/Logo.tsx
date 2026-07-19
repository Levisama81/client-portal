import Link from "next/link";

type LogoProps = {
  href?: string;
  light?: boolean;
  className?: string;
};

export function Logo({ href = "/", light = false, className = "" }: LogoProps) {
  const mark = (
    <span className={`inline-flex items-baseline gap-2 ${className}`}>
      <span
        className={`font-display text-2xl font-semibold tracking-[-0.04em] ${
          light ? "text-paper" : "text-forest"
        }`}
      >
        Portico
      </span>
      <span
        className={`mb-1 h-2 w-2 rounded-[2px] ${
          light ? "bg-chartreuse" : "bg-forest"
        }`}
        aria-hidden
      />
    </span>
  );

  if (!href) return mark;
  return (
    <Link href={href} className="transition hover:opacity-90">
      {mark}
    </Link>
  );
}
