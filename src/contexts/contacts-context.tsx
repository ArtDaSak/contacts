"use client"

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react"

export interface Contact {
  id: string
  firstName: string
  lastName: string
  email: string
  favorite: boolean
}

interface ContactsContextType {
  contacts: Contact[]
  loading: boolean
  error: string | null
  showForm: boolean
  setShowForm: (show: boolean) => void
  addContact: (contact: Omit<Contact, "id">) => Promise<void>
  updateContact: (id: string, updates: Partial<Contact>) => Promise<void>
  deleteContact: (id: string) => Promise<void>
  toggleFavorite: (id: string) => Promise<void>
  refreshContacts: () => Promise<void>
}

const ContactsContext = createContext<ContactsContextType | undefined>(undefined)

export function ContactsProvider({ children }: { children: ReactNode }) {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)

  const API_URL = "https://68fb7df194ec960660263958.mockapi.io/api/users"

  const refreshContacts = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      console.log("Fetching contacts from:", API_URL)
      const response = await fetch(API_URL)
      console.log("Fetch response status:", response.status)
      if (!response.ok) throw new Error("Failed to fetch contacts")
      const data = await response.json()
      console.log("Contacts loaded:", data.length, "items")
      setContacts(data)
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Error loading contacts"
      setError(errorMsg)
      console.error("Error fetching contacts:", err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refreshContacts()
  }, [refreshContacts])

  const addContact = useCallback(async (newContact: Omit<Contact, "id">) => {
    try {
      setError(null)
      console.log("Adding contact with data:", newContact)
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newContact),
      })
      console.log("Create response status:", response.status)
      if (!response.ok) {
        const errorText = await response.text()
        console.error("Server error response:", errorText)
        throw new Error(`Failed to create contact: ${response.status}`)
      }
      const createdContact = await response.json()
      console.log("Contact created successfully:", createdContact)
      setContacts((prev) => [createdContact, ...prev])
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Error creating contact"
      console.error("Error in addContact:", errorMsg, err)
      setError(errorMsg)
      throw err
    }
  }, [])

  const updateContact = useCallback(async (id: string, updates: Partial<Contact>) => {
    try {
      setError(null)
      console.log("Updating contact", id, "with:", updates)
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      })
      if (!response.ok) throw new Error("Failed to update contact")
      const updatedContact = await response.json()
      console.log("Contact updated:", updatedContact)
      setContacts((prev) => prev.map((c) => (c.id === id ? updatedContact : c)))
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Error updating contact"
      setError(errorMsg)
      throw err
    }
  }, [])

  const deleteContact = useCallback(async (id: string) => {
    try {
      setError(null)
      console.log("Deleting contact", id)
      const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" })
      if (!response.ok) throw new Error("Failed to delete contact")
      console.log("Contact deleted successfully")
      setContacts((prev) => prev.filter((c) => c.id !== id))
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Error deleting contact"
      setError(errorMsg)
      throw err
    }
  }, [])

  const toggleFavorite = useCallback(
    async (id: string) => {
      const contact = contacts.find((c) => c.id === id)
      if (!contact) return
      await updateContact(id, { favorite: !contact.favorite })
    },
    [contacts, updateContact],
  )

  const value: ContactsContextType = {
    contacts,
    loading,
    error,
    showForm,
    setShowForm,
    addContact,
    updateContact,
    deleteContact,
    toggleFavorite,
    refreshContacts,
  }

  return <ContactsContext.Provider value={value}>{children}</ContactsContext.Provider>
}

export function useContacts() {
  const context = useContext(ContactsContext)
  if (!context) {
    throw new Error("useContacts must be used within ContactsProvider")
  }
  return context
}
