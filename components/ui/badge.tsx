import React from "react"

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "secondary"
}

export function Badge({ className = "", variant = "default", ...props }: BadgeProps) {
  const variantClasses =
    variant === "secondary"
      ? "bg-slate-800/70 text-slate-100 border-slate-700"
      : "bg-orange-500/10 text-orange-300 border-orange-500/40"

  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
        "border backdrop-blur-sm transition-colors",
        variantClasses,
        className,
      ].join(" ")}
      {...props}
    />
  )
}
