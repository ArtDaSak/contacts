"use client"

import { useCallback } from "react"

const API_URL = "https://68fb7df194ec960660263958.mockapi.io/api/users"

export function useApi() {
  const get = useCallback(async (endpoint = "") => {
    const response = await fetch(`${API_URL}${endpoint}`)
    if (!response.ok) throw new Error("API request failed")
    return response.json()
  }, [])

  const post = useCallback(async (data: unknown, endpoint = "") => {
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error("API request failed")
    return response.json()
  }, [])

  const put = useCallback(async (id: string, data: unknown) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error("API request failed")
    return response.json()
  }, [])

  const del = useCallback(async (id: string) => {
    const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" })
    if (!response.ok) throw new Error("API request failed")
    return response.json()
  }, [])

  return { get, post, put, del }
}
