"use client"

import type { Contact } from "@/contexts/contacts-context"
import { Button } from "./button"

interface CardProps {
  contact: Contact
  variant?: "overview-favorite" | "overview-contact" | "contact-list" | "favorites"
  onToggleFavorite?: () => void
  onRemoveFavorite?: () => void
  onDelete?: () => void
}

export function Card({ contact, variant = "contact-list", onToggleFavorite, onRemoveFavorite, onDelete }: CardProps) {
  const fullName = `${contact.firstName} ${contact.lastName}`
  const hasBorder =
    contact.favorite && (variant === "contact-list" || variant === "favorites" || variant === "overview-favorite")

  return (
    <div
      style={{
        border: "1px solid #e0e0e0",
        borderRadius: "8px",
        padding: "16px",
        textAlign: "center",
        backgroundColor: "#ffffff",
        boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
        transition: "all 0.3s ease",
        cursor: "default",
      }}
    >
      {/* Avatar */}
      <div
        style={{
          width: "80px",
          height: "80px",
          borderRadius: "50%",
          backgroundColor: "#f0f0f0",
          margin: "0 auto 12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: hasBorder ? "3px solid var(--pear)" : "none",
          fontSize: "40px",
          color: "#999",
          fontWeight: "bold",
        }}
      >
        {contact.firstName[0].toUpperCase()}
      </div>

      {/* Name */}
      <h3
        style={{
          fontSize: "14px",
          fontWeight: "500",
          marginBottom: "4px",
          color: "var(--raisin-black)",
        }}
      >
        {fullName}
      </h3>

      {/* Email */}
      <p
        style={{
          fontSize: "12px",
          color: "#999",
          marginBottom: "12px",
        }}
      >
        {contact.email}
      </p>

      {/* Action Buttons */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {variant === "overview-favorite" && (
          <Button variant="danger" onClick={onRemoveFavorite} style={{ fontSize: "12px", padding: "6px 12px" } as any}>
            ❌ Remove
          </Button>
        )}

        {variant === "overview-contact" && (
          <Button variant="icon" onClick={onToggleFavorite} style={{ fontSize: "18px" } as any}>
          <img
            src="/heart.svg"
            alt="Globant Logo"
            style={{ height: "25px", width: "auto" }}
          />
          </Button>
        )}

        {variant === "contact-list" && !contact.favorite && (
          <>
            <Button variant="icon" onClick={onToggleFavorite} style={{ fontSize: "18px" } as any}>
            <img
              src="/heart.svg"
              alt="Globant Logo"
              style={{ height: "25px", width: "auto" }}
            />
            </Button>
            <Button variant="icon" onClick={onDelete} style={{ fontSize: "18px" } as any}>
                        <img
            src="/delete.svg"
            alt="Globant Logo"
            style={{ height: "20px", width: "auto" }}
          />
            </Button>
          </>
        )}

        {variant === "contact-list" && contact.favorite && (
          <>
            <Button
              variant="danger"
              onClick={onRemoveFavorite}
              style={{ fontSize: "12px", padding: "6px 12px" } as any}
            >
              ❌
            </Button>
            <Button variant="icon" onClick={onDelete} style={{ fontSize: "18px" } as any}>
            <img
              src="/delete.svg"
              alt="Globant Logo"
              style={{ height: "20x", width: "auto" }}
            />
            </Button>
          </>
        )}

        {variant === "favorites" && (
          <Button variant="danger" onClick={onRemoveFavorite} style={{ fontSize: "12px", padding: "6px 12px" } as any}>
            ❌ Remove
          </Button>
        )}
      </div>
    </div>
  )
}
