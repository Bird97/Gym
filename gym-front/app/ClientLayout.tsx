"use client"

import type React from "react"
import { Analytics } from "@vercel/analytics/next"
import { AuthGuard } from "@/components/auth-guard"

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <AuthGuard>
      {children}
      <Analytics />
    </AuthGuard>
  )
}
