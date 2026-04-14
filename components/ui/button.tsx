import React from "react"

type ButtonVariant = "default" | "outline" | "ghost" | "tech"
type ButtonSize = "default" | "sm" | "icon"

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  asChild?: boolean
  children: React.ReactNode
}

function getVariantClasses(variant: ButtonVariant) {
  if (variant === "outline") {
    return "border border-orange-400/60 bg-transparent text-orange-500 hover:bg-orange-500/10 hover:border-orange-400"
  }
  if (variant === "ghost") {
    return "hover:bg-white/5 hover:text-orange-200"
  }
  if (variant === "tech") {
    return [
      "bg-gradient-to-r from-slate-950 via-slate-900 to-slate-800",
      "text-orange-300 border border-orange-500/60",
      "shadow-[0_0_20px_rgba(56,189,248,0.25)]",
      "hover:text-orange-200 hover:border-orange-400 hover:shadow-[0_0_30px_rgba(249,115,22,0.45)]",
    ].join(" ")
  }
  return "bg-gradient-to-r from-orange-500 via-orange-400 to-amber-300 text-slate-950 shadow-md hover:shadow-lg hover:brightness-105"
}

function getSizeClasses(size: ButtonSize) {
  if (size === "sm") {
    return "h-9 px-3"
  }
  if (size === "icon") {
    return "h-10 w-10"
  }
  return "h-10 px-4 py-2"
}

export function Button({
  className = "",
  variant = "default",
  size = "default",
  asChild = false,
  children,
  ...props
}: ButtonProps) {
  const classes = [
    "inline-flex items-center justify-center rounded-full text-sm font-medium",
    "transition-all duration-200",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950",
    "disabled:pointer-events-none disabled:opacity-50",
    getVariantClasses(variant),
    getSizeClasses(size),
    className,
  ]
    .filter(Boolean)
    .join(" ")

  if (asChild && React.isValidElement(children)) {
    const child = children as React.ReactElement<{ className?: string }>
    return React.cloneElement(child, {
      className: [classes, child.props?.className].filter(Boolean).join(" "),
    })
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
