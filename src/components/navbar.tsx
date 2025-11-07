"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useContacts } from "@/contexts/contacts-context"
import { Button } from "./button"

export function Navbar() {
  const pathname = usePathname()
  const { setShowForm } = useContacts()

  const isActive = (path: string) => pathname === path

  return (
    <nav
      style={{
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #e0e0e0",
        padding: "16px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
{/* Logo */}
      <Link
        href="/"
        style={{
          textDecoration: "none",
          fontSize: "24px",
          fontWeight: "bold",
          color: "var(--raisin-black)",
        }}
      >
        <img
          src="/logo.png"
          alt="Globant Logo"
          style={{ height: "40px", width: "auto" }}
        />
      </Link>


      {/* Nav Links */}
      <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
        <Link
          href="/"
          style={{
            textDecoration: "none",
            color: isActive("/") ? "var(--pear)" : "var(--raisin-black)",
            fontSize: "14px",
            fontWeight: isActive("/") ? "500" : "400",
            transition: "color 0.3s",
          }}
        >
          Overview
        </Link>

        <Link
          href="/contact"
          style={{
            textDecoration: "none",
            color: isActive("/contact") ? "var(--pear)" : "var(--raisin-black)",
            fontSize: "14px",
            fontWeight: isActive("/contact") ? "500" : "400",
            transition: "color 0.3s",
          }}
        >
          Contacts
        </Link>

        <Link
          href="/favorites"
          style={{
            textDecoration: "none",
            color: isActive("/favorites") ? "var(--pear)" : "var(--raisin-black)",
            fontSize: "14px",
            fontWeight: isActive("/favorites") ? "500" : "400",
            transition: "color 0.3s",
          }}
        >
          Favorites
        </Link>

        <Button
          variant="primary"
          onClick={() => setShowForm(true)}
          style={
            {
              padding: "8px 16px",
              fontSize: "12px",
              fontWeight: "500",
            } as any
          }
        >
          + NEW
        </Button>
      </div>
    </nav>
  )
}
