"use client"

import type React from "react"
import { useState } from "react"
import { useContacts } from "@/contexts/contacts-context"
import { Button } from "./button"

export function FormModal() {
  const { addContact, setShowForm, error } = useContacts()
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    favorite: false,
  })
  const [loading, setLoading] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
    setFormError(null)
  }

  const validateForm = () => {
    if (!formData.firstName.trim()) {
      setFormError("First name is required")
      return false
    }
    if (!formData.lastName.trim()) {
      setFormError("Last name is required")
      return false
    }
    if (!formData.email.trim()) {
      setFormError("Email is required")
      return false
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setFormError("Please enter a valid email")
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    try {
      setLoading(true)
      console.log("Form: Submitting contact with data:", formData)
      await addContact(formData)
      console.log("Form: Contact added successfully")
      setFormData({ firstName: "", lastName: "", email: "", favorite: false })
      setShowForm(false)
    } catch (err) {
      console.error("Form: Error creating contact:", err)
      setFormError("Failed to create contact. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    setShowForm(false)
    setFormData({ firstName: "", lastName: "", email: "", favorite: false })
    setFormError(null)
  }

  return (
    <div
      style={{
        position: "fixed",
        top: "0",
        left: "0",
        right: "0",
        bottom: "0",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: "1000",
      }}
      onClick={handleClose}
    >
      <div
        style={{
          backgroundColor: "var(--pear)",
          padding: "40px",
          borderRadius: "8px",
          width: "90%",
          maxWidth: "400px",
          boxShadow: "0 4px 16px rgba(0, 0, 0, 0.2)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Error Message */}
        {(formError || error) && (
          <div
            style={{
              backgroundColor: "var(--blush)",
              color: "#ffffff",
              padding: "12px",
              borderRadius: "4px",
              marginBottom: "16px",
              fontSize: "12px",
            }}
          >
            {formError || error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* First Name */}
          <div style={{ marginBottom: "16px" }}>
            <input
              type="text"
              name="firstName"
              placeholder="First name"
              value={formData.firstName}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "12px",
                border: "none",
                borderRadius: "4px",
                fontSize: "14px",
                fontFamily: "roboto-regular, sans-serif",
              }}
            />
          </div>

          {/* Last Name */}
          <div style={{ marginBottom: "16px" }}>
            <input
              type="text"
              name="lastName"
              placeholder="Last name"
              value={formData.lastName}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "12px",
                border: "none",
                borderRadius: "4px",
                fontSize: "14px",
                fontFamily: "roboto-regular, sans-serif",
              }}
            />
          </div>

          {/* Email */}
          <div style={{ marginBottom: "16px" }}>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "12px",
                border: "none",
                borderRadius: "4px",
                fontSize: "14px",
                fontFamily: "roboto-regular, sans-serif",
              }}
            />
          </div>

          {/* Favorite Checkbox */}
          <div style={{ marginBottom: "24px", display: "flex", alignItems: "center", gap: "12px" }}>
            <label style={{ fontSize: "14px", color: "var(--raisin-black)", margin: "0" }}>Enable like favorite</label>
            <input
              type="checkbox"
              name="favorite"
              checked={formData.favorite}
              onChange={handleChange}
              style={{
                width: "18px",
                height: "18px",
                cursor: "pointer",
              }}
            />
          </div>

          {/* Submit Button */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Button
              type="submit"
              variant="secondary"
              disabled={loading}
              style={{ fontSize: "14px", padding: "10px 24px" } as any}
            >
              {loading ? "Saving..." : "SAVE"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
