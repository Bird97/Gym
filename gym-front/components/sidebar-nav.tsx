"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useEffect, useRef, useState } from "react"
import {
  Users,
  CreditCard,
  DollarSign,
  Package,
  Wrench,
  UserCheck,
  LayoutDashboard,
  Settings,
  UserCircle,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { authService } from "@/services/auth.service"
import { toast } from "sonner"

const navItems = [
  {
    title: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Clientes",
    href: "/clientes",
    icon: Users,
  },
  {
    title: "Entrenadores",
    href: "/entrenadores",
    icon: UserCircle,
  },
  {
    title: "Membresías",
    href: "/membresias",
    icon: CreditCard,
  },
  {
    title: "Finanzas",
    href: "/finanzas",
    icon: DollarSign,
  },
  {
    title: "Inventario",
    href: "/inventario",
    icon: Package,
  },
  {
    title: "Máquinas",
    href: "/maquinas",
    icon: Wrench,
  },
  {
    title: "Entradas/Salidas",
    href: "/acceso",
    icon: UserCheck,
  },
  {
    title: "Configuración",
    href: "/configuracion",
    icon: Settings,
  },
]

export function SidebarNav() {
  const pathname = usePathname()
  const [isCollapsed, setIsCollapsed] = useState(false)
  const sidebarRef = useRef<HTMLDivElement>(null)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    // Cargar datos del usuario
    const currentUser = authService.getCurrentUser()
    setUser(currentUser)

    function handleClickOutside(event: MouseEvent) {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node) && !isCollapsed) {
        setIsCollapsed(true)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isCollapsed])

  const handleLogout = () => {
    authService.logout()
    toast.success("Sesión cerrada")
  }

  return (
    <div
      ref={sidebarRef}
      className={cn(
        "flex h-screen flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300 ease-in-out",
        isCollapsed ? "w-20" : "w-64",
      )}
    >
      <div className="flex h-16 items-center border-b border-sidebar-border px-6 justify-between">
        <div className={cn("flex items-center gap-2 transition-opacity duration-200", isCollapsed && "opacity-0")}>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary">
            <span className="text-lg font-bold text-sidebar-primary-foreground">G</span>
          </div>
          <span className="text-lg font-semibold text-sidebar-foreground whitespace-nowrap">GymAdmin</span>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={cn("h-8 w-8 transition-all duration-300", isCollapsed && "mx-auto")}
        >
          {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => {
                if (isCollapsed) {
                  setIsCollapsed(false)
                }
              }}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 hover:scale-105",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
                isCollapsed && "justify-center",
              )}
              title={isCollapsed ? item.title : undefined}
            >
              <Icon className={cn("h-5 w-5 transition-transform duration-200", isActive && "scale-110")} />
              <span
                className={cn(
                  "transition-all duration-200",
                  isCollapsed ? "w-0 opacity-0 overflow-hidden" : "w-auto opacity-100",
                )}
              >
                {item.title}
              </span>
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-sidebar-border p-4 space-y-2">
        <div
          className={cn(
            "flex items-center gap-3 rounded-lg bg-sidebar-accent/50 px-3 py-2 transition-all duration-200",
            isCollapsed && "justify-center",
          )}
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sidebar-primary flex-shrink-0">
            <span className="text-xs font-semibold text-sidebar-primary-foreground">
              {user?.name?.substring(0, 2).toUpperCase() || "AD"}
            </span>
          </div>
          <div
            className={cn(
              "flex-1 text-sm transition-all duration-200",
              isCollapsed ? "w-0 opacity-0 overflow-hidden" : "w-auto opacity-100",
            )}
          >
            <p className="font-medium text-sidebar-foreground">{user?.name || "Administrador"}</p>
            <p className="text-xs text-sidebar-foreground/60">{user?.email || "admin@gym.com"}</p>
          </div>
        </div>

        <Button
          variant="ghost"
          onClick={handleLogout}
          className={cn(
            "w-full justify-start text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50",
            isCollapsed && "justify-center px-2",
          )}
          title={isCollapsed ? "Cerrar sesión" : undefined}
        >
          <LogOut className={cn("h-4 w-4", !isCollapsed && "mr-2")} />
          <span
            className={cn(
              "transition-all duration-200",
              isCollapsed ? "w-0 opacity-0 overflow-hidden" : "w-auto opacity-100",
            )}
          >
            Cerrar sesión
          </span>
        </Button>
      </div>
    </div>
  )
}
