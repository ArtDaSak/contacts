"use client"

import { useContacts } from "@/contexts/contacts-context"
import { Navbar } from "@/components/navbar"
import { Card } from "@/components/card"
import { FormModal } from "@/components/form"

export default function Overview() {
  const { contacts, loading, error, showForm, toggleFavorite, deleteContact } = useContacts()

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

  const favorites = contacts.filter((c) => c.favorite)
  const nonFavorites = contacts.filter((c) => !c.favorite)

  const displayFavorites = favorites.slice(0, 4)
  const displayContacts = nonFavorites.slice(0, 12)

  return (
    <div>
      <Navbar />

      <main style={{ padding: "32px 24px", maxWidth: "1200px", margin: "0 auto" }}>
        {/* Favorites Section */}
        {displayFavorites.length > 0 && (
          <section style={{ marginBottom: "48px" }}>
            <h2 className="section-title" style={{ borderBottomColor: "var(--pear)" }}>
              Favorites
            </h2>
            <div className="grid-4">
              {displayFavorites.map((contact) => (
                <Card
                  key={contact.id}
                  contact={contact}
                  variant="overview-favorite"
                  onRemoveFavorite={() => toggleFavorite(contact.id)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Contact List Section */}
        {displayContacts.length > 0 && (
          <section>
            <h2 className="section-title" style={{ borderBottomColor: "var(--pear)" }}>
              Contact List
            </h2>
            <div className="grid-4">
              {displayContacts.map((contact) => (
                <Card
                  key={contact.id}
                  contact={contact}
                  variant="overview-contact"
                  onToggleFavorite={() => toggleFavorite(contact.id)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Empty State */}
        {displayFavorites.length === 0 && displayContacts.length === 0 && (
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
