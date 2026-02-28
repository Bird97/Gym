"use client"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { authService } from "@/services/auth.service"
import { Spinner } from "@/components/ui/spinner"

interface AuthGuardProps {
  children: React.ReactNode
}

export function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    const checkAuth = () => {
      // Rutas públicas que no requieren autenticación
      const publicRoutes = ["/login"]
      
      if (publicRoutes.includes(pathname)) {
        setIsChecking(false)
        return
      }

      // Verificar si está autenticado
      const isAuthenticated = authService.isAuthenticated()
      
      if (!isAuthenticated) {
        router.push("/login")
      } else {
        setIsChecking(false)
      }
    }

    checkAuth()
  }, [pathname, router])

  // Si está verificando o redirigiendo, mostrar spinner
  if (isChecking) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Spinner />
      </div>
    )
  }

  return <>{children}</>
}
