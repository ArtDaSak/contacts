import type React from "react"
import type { Metadata } from "next"
import { ContactsProvider } from "@/contexts/contacts-context"
import "./globals.css"

export const metadata: Metadata = {
  title: "Contacts App",
  description: "Manage your contacts easily",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <ContactsProvider>{children}</ContactsProvider>
      </body>
    </html>
  )
}
