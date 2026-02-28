"use client"

import { useState } from "react"
import { SidebarNav } from "@/components/sidebar-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, Edit, Trash2, MoreVertical, AlertCircle, Wrench, Calendar, CheckCircle2 } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { MachineForm } from "@/components/machine-form"
import { MaintenanceForm } from "@/components/maintenance-form"

// Mock data
const machines = [
  {
    id: 1,
    name: "Cinta de Correr #1",
    brand: "TechnoGym",
    model: "Run 700",
    location: "Área Cardio - Zona A",
    purchaseDate: "2022-03-15",
    purchasePrice: 45000,
    status: "Operativa",
    lastMaintenance: "2024-01-05",
    nextMaintenance: "2024-04-05",
    maintenanceInterval: 90,
    maintenanceCost: 1500,
    notes: "Uso intensivo diario",
  },
  {
    id: 2,
    name: "Cinta de Correr #2",
    brand: "TechnoGym",
    model: "Run 700",
    location: "Área Cardio - Zona A",
    purchaseDate: "2022-03-15",
    purchasePrice: 45000,
    status: "Operativa",
    lastMaintenance: "2023-12-20",
    nextMaintenance: "2024-03-20",
    maintenanceInterval: 90,
    maintenanceCost: 1500,
  },
  {
    id: 3,
    name: "Cinta de Correr #3",
    brand: "TechnoGym",
    model: "Run 700",
    location: "Área Cardio - Zona A",
    purchaseDate: "2022-06-10",
    purchasePrice: 45000,
    status: "Mantenimiento",
    lastMaintenance: "2024-01-07",
    nextMaintenance: "2024-04-07",
    maintenanceInterval: 90,
    maintenanceCost: 1500,
    notes: "En mantenimiento preventivo",
  },
  {
    id: 4,
    name: "Bicicleta Estática #1",
    brand: "Life Fitness",
    model: "IC7",
    location: "Área Cardio - Zona B",
    purchaseDate: "2021-11-20",
    purchasePrice: 32000,
    status: "Operativa",
    lastMaintenance: "2024-01-02",
    nextMaintenance: "2024-07-02",
    maintenanceInterval: 180,
    maintenanceCost: 800,
  },
  {
    id: 5,
    name: "Bicicleta Estática #7",
    brand: "Life Fitness",
    model: "IC7",
    location: "Área Cardio - Zona B",
    purchaseDate: "2023-02-10",
    purchasePrice: 32000,
    status: "Operativa",
    lastMaintenance: "2023-12-15",
    nextMaintenance: "2024-01-10",
    maintenanceInterval: 180,
    maintenanceCost: 800,
    notes: "Requiere revisión pronto",
  },
  {
    id: 6,
    name: "Prensa de Piernas",
    brand: "Matrix",
    model: "G3-PL70",
    location: "Área Pesas - Zona C",
    purchaseDate: "2022-08-05",
    purchasePrice: 58000,
    status: "Operativa",
    lastMaintenance: "2023-12-28",
    nextMaintenance: "2024-01-15",
    maintenanceInterval: 60,
    maintenanceCost: 2200,
  },
  {
    id: 7,
    name: "Banco de Pecho Inclinado",
    brand: "Hammer Strength",
    model: "HSIP",
    location: "Área Pesas - Zona D",
    purchaseDate: "2021-09-12",
    purchasePrice: 38000,
    status: "Fuera de Servicio",
    lastMaintenance: "2023-11-10",
    nextMaintenance: "2024-02-10",
    maintenanceInterval: 90,
    maintenanceCost: 1200,
    notes: "Requiere reparación urgente - Cable roto",
  },
]

export default function MaquinasContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isMachineDialogOpen, setIsMachineDialogOpen] = useState(false)
  const [isMaintenanceDialogOpen, setIsMaintenanceDialogOpen] = useState(false)
  const [selectedMachine, setSelectedMachine] = useState<any>(null)

  const nextWeekMaintenances = machines.filter((m) => {
    const nextDate = new Date(m.nextMaintenance)
    const today = new Date()
    const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
    return nextDate <= weekFromNow && nextDate >= today
  })

  const outOfServiceCount = machines.filter((m) => m.status === "Fuera de Servicio").length
  const totalMaintenanceCost = machines.reduce((sum, m) => sum + m.maintenanceCost, 0)

  const handleAddMachine = () => {
    setSelectedMachine(null)
    setIsMachineDialogOpen(true)
  }

  const handleEditMachine = (machine: any) => {
    setSelectedMachine(machine)
    setIsMachineDialogOpen(true)
  }

  const handleScheduleMaintenance = (machine: any) => {
    setSelectedMachine(machine)
    setIsMaintenanceDialogOpen(true)
  }

  return (
    <div className="flex h-screen">
      <SidebarNav />

      <main className="flex-1 overflow-y-auto">
        <div className="border-b bg-card">
          <div className="flex h-16 items-center justify-between px-8">
            <h1 className="text-2xl font-semibold text-foreground">Gestión de Máquinas</h1>
            <Button onClick={handleAddMachine} className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Plus className="mr-2 h-4 w-4" />
              Agregar Máquina
            </Button>
          </div>
        </div>

        <div className="p-8 space-y-6">
          {/* Stats */}
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-foreground">{machines.length}</div>
                    <p className="text-sm text-muted-foreground">Total Máquinas</p>
                  </div>
                  <Wrench className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-secondary">
                      {machines.filter((m) => m.status === "Operativa").length}
                    </div>
                    <p className="text-sm text-muted-foreground">Operativas</p>
                  </div>
                  <CheckCircle2 className="h-8 w-8 text-secondary" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-destructive">{outOfServiceCount}</div>
                    <p className="text-sm text-muted-foreground">Fuera de Servicio</p>
                  </div>
                  <AlertCircle className="h-8 w-8 text-destructive" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div>
                  <div className="text-2xl font-bold text-foreground">${totalMaintenanceCost.toLocaleString()}</div>
                  <p className="text-sm text-muted-foreground">Costo Mantenimiento</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Upcoming Maintenances */}
          {nextWeekMaintenances.length > 0 && (
            <Card className="border-chart-3/50 bg-chart-3/5">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-chart-3" />
                  <CardTitle className="text-chart-3">Mantenimientos Próximos (7 días)</CardTitle>
                </div>
                <CardDescription>Máquinas que requieren mantenimiento pronto</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {nextWeekMaintenances.map((machine) => (
                    <div
                      key={machine.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-background border border-border"
                    >
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{machine.name}</p>
                        <p className="text-sm text-muted-foreground">{machine.location}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm font-semibold text-foreground">
                            {new Date(machine.nextMaintenance).toLocaleDateString("es-MX")}
                          </p>
                          <p className="text-xs text-muted-foreground">${machine.maintenanceCost}</p>
                        </div>
                        <Button size="sm" onClick={() => handleScheduleMaintenance(machine)}>
                          Programar
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Search */}
          <Card>
            <CardContent className="pt-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Buscar máquinas por nombre, marca o ubicación..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </CardContent>
          </Card>

          {/* Machines Table */}
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Lista de Máquinas</CardTitle>
              <CardDescription>Equipamiento y programación de mantenimiento</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border border-border overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50 border-b border-border">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Máquina</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Ubicación</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Estado</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Último Mantenimiento</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Próximo Mantenimiento</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Costo</th>
                      <th className="px-4 py-3 text-right text-sm font-medium text-foreground">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {machines.map((machine) => {
                      const nextDate = new Date(machine.nextMaintenance)
                      const today = new Date()
                      const daysUntilMaintenance = Math.floor(
                        (nextDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
                      )
                      const needsMaintenance = daysUntilMaintenance <= 7

                      return (
                        <tr key={machine.id} className="hover:bg-muted/30">
                          <td className="px-4 py-3">
                            <div>
                              <p className="font-medium text-foreground">{machine.name}</p>
                              <p className="text-sm text-muted-foreground">
                                {machine.brand} - {machine.model}
                              </p>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-sm text-foreground">{machine.location}</td>
                          <td className="px-4 py-3">
                            <Badge
                              variant={
                                machine.status === "Operativa"
                                  ? "default"
                                  : machine.status === "Mantenimiento"
                                    ? "secondary"
                                    : "destructive"
                              }
                            >
                              {machine.status}
                            </Badge>
                          </td>
                          <td className="px-4 py-3 text-sm text-muted-foreground">
                            {new Date(machine.lastMaintenance).toLocaleDateString("es-MX")}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <span
                                className={`text-sm ${needsMaintenance ? "font-semibold text-chart-3" : "text-foreground"}`}
                              >
                                {new Date(machine.nextMaintenance).toLocaleDateString("es-MX")}
                              </span>
                              {needsMaintenance && <AlertCircle className="h-4 w-4 text-chart-3" />}
                            </div>
                            <p className="text-xs text-muted-foreground">
                              {daysUntilMaintenance > 0 ? `En ${daysUntilMaintenance} días` : "Vencido"}
                            </p>
                          </td>
                          <td className="px-4 py-3 font-semibold text-foreground">
                            ${machine.maintenanceCost.toLocaleString()}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleScheduleMaintenance(machine)}>
                                  <Calendar className="mr-2 h-4 w-4" />
                                  Programar Mantenimiento
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleEditMachine(machine)}>
                                  <Edit className="mr-2 h-4 w-4" />
                                  Editar
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-destructive">
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  Eliminar
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Add/Edit Machine Dialog */}
      <Dialog open={isMachineDialogOpen} onOpenChange={setIsMachineDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedMachine ? "Editar Máquina" : "Nueva Máquina"}</DialogTitle>
            <DialogDescription>
              {selectedMachine ? "Actualiza la información de la máquina" : "Agrega una nueva máquina al gimnasio"}
            </DialogDescription>
          </DialogHeader>
          <MachineForm machine={selectedMachine} onClose={() => setIsMachineDialogOpen(false)} />
        </DialogContent>
      </Dialog>

      {/* Schedule Maintenance Dialog */}
      <Dialog open={isMaintenanceDialogOpen} onOpenChange={setIsMaintenanceDialogOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Programar Mantenimiento</DialogTitle>
            <DialogDescription>Registra el mantenimiento de la máquina</DialogDescription>
          </DialogHeader>
          <MaintenanceForm machine={selectedMachine} onClose={() => setIsMaintenanceDialogOpen(false)} />
        </DialogContent>
      </Dialog>
    </div>
  )
}
