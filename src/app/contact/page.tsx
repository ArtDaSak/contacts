"use client"

import { useState, useMemo } from "react"
import { useContacts } from "@/contexts/contacts-context"
import { Navbar } from "@/components/navbar"
import { Card } from "@/components/card"
import { FormModal } from "@/components/form"
import { Button } from "@/components/button"

const ITEMS_PER_PAGE = 16 // 4 rows x 4 columns

export default function ContactsPage() {
  const { contacts, loading, error, showForm, toggleFavorite, deleteContact } = useContacts()
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = useMemo(() => {
    return Math.ceil(contacts.length / ITEMS_PER_PAGE)
  }, [contacts.length])

  const paginatedContacts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    const endIndex = startIndex + ITEMS_PER_PAGE
    return contacts.slice(startIndex, endIndex)
  }, [contacts, currentPage])

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1)
  }

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1)
  }

  if (loading) {
    return (
      <div>
        <Navbar />
        <div style={{ textAlign: "center", padding: "40px 20px" }}>
          <p>Loading contacts...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div>
        <Navbar />
        <div style={{ textAlign: "center", padding: "40px 20px", color: "var(--blush)" }}>
          <p>Error: {error}</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <Navbar />

      <main style={{ padding: "32px 24px", maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <h2 className="section-title" style={{ borderBottomColor: "var(--pear)" }}>
          Contact List
        </h2>

        {/* Grid */}
        {paginatedContacts.length > 0 ? (
          <>
            <div className="grid-4">
              {paginatedContacts.map((contact) => (
                <Card
                  key={contact.id}
                  contact={contact}
                  variant="contact-list"
                  onToggleFavorite={() => toggleFavorite(contact.id)}
                  onRemoveFavorite={() => toggleFavorite(contact.id)}
                  onDelete={() => deleteContact(contact.id)}
                />
              ))}
            </div>

            {/* Pagination */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "16px",
                marginTop: "40px",
                paddingBottom: "20px",
              }}
            >
              <Button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                variant="secondary"
                style={
                  {
                    fontSize: "12px",
                    padding: "8px 12px",
                    opacity: currentPage === 1 ? 0.5 : 1,
                    cursor: currentPage === 1 ? "not-allowed" : "pointer",
                  } as any
                }
              >
                ←
              </Button>

              <span style={{ fontSize: "14px", color: "var(--raisin-black)" }}>
                {currentPage} de {totalPages}
              </span>

              <Button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                variant="secondary"
                style={
                  {
                    fontSize: "12px",
                    padding: "8px 12px",
                    opacity: currentPage === totalPages ? 0.5 : 1,
                    cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                  } as any
                }
              >
                →
              </Button>
            </div>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "40px 20px" }}>
            <p>No contacts yet. Click +NEW to create one.</p>
          </div>
        )}
      </main>

      {/* Form Modal */}
      {showForm && <FormModal />}
    </div>
  )
}
