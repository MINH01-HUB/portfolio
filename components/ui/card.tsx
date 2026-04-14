import React from "react"

type DivProps = React.HTMLAttributes<HTMLDivElement>

export function Card({ className = "", ...props }: DivProps) {
  return (
    <div
      className={[
        "rounded-2xl border bg-slate-950/40 text-card-foreground shadow-sm",
        "backdrop-blur-sm transition-all duration-200",
        "hover:border-orange-400 hover:shadow-xl hover:-translate-y-1",
        className,
      ].join(" ")}
      {...props}
    />
  )
}

export function CardContent({ className = "", ...props }: DivProps) {
  return <div className={["p-6", className].join(" ")} {...props} />
}
