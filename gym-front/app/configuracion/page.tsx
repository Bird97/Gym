"use client"

import { SidebarNav } from "@/components/sidebar-nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Building2, Bell, Fingerprint } from "lucide-react"

export default function ConfiguracionPage() {
  return (
    <div className="flex h-screen">
      <SidebarNav />

      <main className="flex-1 overflow-y-auto">
        <div className="border-b bg-card">
          <div className="flex h-16 items-center px-8">
            <h1 className="text-2xl font-semibold text-foreground">Configuración</h1>
          </div>
        </div>

        <div className="p-8 space-y-6">
          {/* Gym Information */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-primary" />
                <CardTitle className="text-foreground">Información del Gimnasio</CardTitle>
              </div>
              <CardDescription>Datos generales de tu negocio</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="gymName">Nombre del Gimnasio</Label>
                  <Input id="gymName" defaultValue="GymFit Pro" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input id="phone" defaultValue="+52 555 1234 5678" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Dirección</Label>
                <Input id="address" defaultValue="Av. Principal #123, Col. Centro" />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="email">Email de Contacto</Label>
                  <Input id="email" type="email" defaultValue="contacto@gymfitpro.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website">Sitio Web</Label>
                  <Input id="website" defaultValue="www.gymfitpro.com" />
                </div>
              </div>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Guardar Cambios</Button>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-primary" />
                <CardTitle className="text-foreground">Notificaciones</CardTitle>
              </div>
              <CardDescription>Configura las alertas y recordatorios del sistema</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Alertas de Membresías por Vencer</Label>
                  <p className="text-sm text-muted-foreground">Notificar cuando una membresía esté próxima a vencer</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Alertas de Stock Bajo</Label>
                  <p className="text-sm text-muted-foreground">
                    Notificar cuando el inventario alcance el nivel mínimo
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Recordatorios de Mantenimiento</Label>
                  <p className="text-sm text-muted-foreground">Alertas para mantenimiento de máquinas programado</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Notificaciones por Email</Label>
                  <p className="text-sm text-muted-foreground">Enviar reportes diarios por correo electrónico</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          {/* Access Control */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Fingerprint className="h-5 w-5 text-primary" />
                <CardTitle className="text-foreground">Control de Acceso</CardTitle>
              </div>
              <CardDescription>Configuración del lector de huella digital</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Lector de Huella Activo</Label>
                  <p className="text-sm text-muted-foreground">Habilitar el sistema de control de acceso biométrico</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Registro Automático de Salidas</Label>
                  <p className="text-sm text-muted-foreground">Registrar salidas automáticamente después de 4 horas</p>
                </div>
                <Switch />
              </div>
              <Separator />
              <div className="space-y-2">
                <Label htmlFor="deviceId">ID del Dispositivo</Label>
                <Input id="deviceId" defaultValue="FP-READER-001" disabled />
                <p className="text-sm text-muted-foreground">
                  Este será configurado cuando conectes el lector de huella
                </p>
              </div>
            </CardContent>
          </Card>

          {/* System Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Configuración del Sistema</CardTitle>
              <CardDescription>Preferencias generales de la aplicación</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="currency">Moneda</Label>
                <Input id="currency" defaultValue="MXN - Peso Mexicano" disabled />
              </div>
              <div className="space-y-2">
                <Label htmlFor="timezone">Zona Horaria</Label>
                <Input id="timezone" defaultValue="América/México_Ciudad" disabled />
              </div>
              <div className="space-y-2">
                <Label htmlFor="language">Idioma</Label>
                <Input id="language" defaultValue="Español (México)" disabled />
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
