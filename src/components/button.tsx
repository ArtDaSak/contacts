"use client"

import type React from "react"

interface ButtonProps {
  onClick?: () => void
  children: React.ReactNode
  variant?: "primary" | "secondary" | "danger" | "icon"
  disabled?: boolean
  type?: "button" | "submit" | "reset"
  className?: string
}

export function Button({
  onClick,
  children,
  variant = "primary",
  disabled = false,
  type = "button",
  className = "",
}: ButtonProps) {
  const baseStyles = "px-4 py-2 rounded-md font-roboto-regular cursor-pointer border-none outline-none"

  const variants = {
    primary: "bg-pear text-raisin-black",
    secondary: "bg-jet text-white",
    danger: "bg-blush text-white",
    icon: "bg-transparent p-2 rounded-md text-xl",
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      style={{
        backgroundColor:
          variant === "primary"
            ? "var(--pear)"
            : variant === "secondary"
              ? "var(--jet)"
              : variant === "danger"
                ? "var(--blush)"
                : "transparent",
        color: variant === "icon" ? "inherit" : "inherit",
        border: "none",
        outline: "none",
        boxShadow: "none",
      }}
    >
      {children}
    </button>
  )
}
