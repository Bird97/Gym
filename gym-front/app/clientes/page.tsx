"use client"

import { useState, useEffect } from "react"
import { SidebarNav } from "@/components/sidebar-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, Edit, Trash2, MoreVertical, AlertTriangle } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ClientForm } from "@/components/client-form"
import { clientService, type Client } from "@/services/client.service"
import { toast } from "sonner"
import { Spinner } from "@/components/ui/spinner"

export default function ClientesPage() {
  const [clients, setClients] = useState<Client[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedClient, setSelectedClient] = useState<Client | null>(null)

  useEffect(() => {
    loadClients()
  }, [])

  const loadClients = async () => {
    try {
      setLoading(true)
      const data = await clientService.getAll()
      setClients(data)
    } catch (error) {
      toast.error('Error al cargar clientes')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddClient = () => {
    setSelectedClient(null)
    setIsDialogOpen(true)
  }

  const handleEditClient = (client: Client) => {
    setSelectedClient(client)
    setIsDialogOpen(true)
  }

  const handleDeleteClient = async (id: number) => {
    if (!confirm('¿Estás seguro de eliminar este cliente?')) return

    try {
      await clientService.delete(id)
      toast.success('Cliente eliminado exitosamente')
      loadClients()
    } catch (error) {
      toast.error('Error al eliminar cliente')
      console.error(error)
    }
  }

  const handleSaveClient = () => {
    setIsDialogOpen(false)
    setSelectedClient(null)
    loadClients()
  }

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.phone.includes(searchQuery)
  )

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
      active: { label: "Activa", variant: "default" },
      inactive: { label: "Inactiva", variant: "secondary" },
      expired: { label: "Vencida", variant: "destructive" },
    }
    return statusMap[status] || { label: status, variant: "outline" }
  }

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Spinner />
      </div>
    )
  }

  return (
    <div className="flex h-screen">
      <SidebarNav />

      <main className="flex-1 overflow-y-auto">
        <div className="border-b bg-card">
          <div className="flex h-16 items-center justify-between px-8">
            <h1 className="text-2xl font-semibold text-foreground">Gestión de Clientes</h1>
            <Button onClick={handleAddClient} className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Plus className="mr-2 h-4 w-4" />
              Nuevo Cliente
            </Button>
          </div>
        </div>

        <div className="p-8 space-y-6">
          {/* Search and Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Buscar por nombre, email o teléfono..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <Button variant="outline">Filtros</Button>
              </div>
            </CardContent>
          </Card>

          {/* Stats */}
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-foreground">{clients.length}</div>
                <p className="text-sm text-muted-foreground">Total Clientes</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-secondary">
                  {clients.filter(c => c.status === 'active').length}
                </div>
                <p className="text-sm text-muted-foreground">Membresías Activas</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-chart-3">
                  {clients.filter(c => c.status === 'inactive').length}
                </div>
                <p className="text-sm text-muted-foreground">Inactivas</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-destructive">
                  {clients.filter(c => c.status === 'expired').length}
                </div>
                <p className="text-sm text-muted-foreground">Membresías Vencidas</p>
              </CardContent>
            </Card>
          </div>

          {/* Clients Table */}
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Lista de Clientes</CardTitle>
              <CardDescription>Administra la información de todos tus clientes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border border-border">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b border-border bg-muted/50">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Cliente</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Contacto</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Membresía</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Estado</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Fecha Registro</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Alertas</th>
                        <th className="px-4 py-3 text-right text-sm font-medium text-foreground">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {filteredClients.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="px-4 py-8 text-center text-muted-foreground">
                            {searchQuery ? 'No se encontraron clientes con ese criterio' : 'No hay clientes registrados'}
                          </td>
                        </tr>
                      ) : (
                        filteredClients.map((client) => {
                          const statusInfo = getStatusBadge(client.status)
                          return (
                            <tr key={client.id} className="hover:bg-muted/30 transition-colors">
                              <td className="px-4 py-3">
                                <div>
                                  <p className="font-medium text-foreground">{client.name}</p>
                                  <p className="text-sm text-muted-foreground">ID: {client.id}</p>
                                </div>
                              </td>
                              <td className="px-4 py-3">
                                <div>
                                  <p className="text-sm text-foreground">{client.email}</p>
                                  <p className="text-sm text-muted-foreground">{client.phone}</p>
                                </div>
                              </td>
                              <td className="px-4 py-3">
                                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                                  Ver Membresía
                                </Badge>
                              </td>
                              <td className="px-4 py-3">
                                <Badge variant={statusInfo.variant}>
                                  {statusInfo.label}
                                </Badge>
                              </td>
                              <td className="px-4 py-3 text-sm text-foreground">
                                {new Date(client.join_date).toLocaleDateString('es-CO')}
                              </td>
                              <td className="px-4 py-3">
                                {client.has_health_issues && (
                                  <div className="flex items-center gap-1 text-destructive">
                                    <AlertTriangle className="h-4 w-4" />
                                    <span className="text-xs">Condición médica</span>
                                  </div>
                                )}
                              </td>
                              <td className="px-4 py-3 text-right">
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon">
                                      <MoreVertical className="h-4 w-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={() => handleEditClient(client)}>
                                      <Edit className="mr-2 h-4 w-4" />
                                      Editar
                                    </DropdownMenuItem>
                                    <DropdownMenuItem className="text-destructive" onClick={() => handleDeleteClient(client.id)}>
                                      <Trash2 className="mr-2 h-4 w-4" />
                                      Eliminar
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </td>
                            </tr>
                          )
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Add/Edit Client Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedClient ? "Editar Cliente" : "Nuevo Cliente"}</DialogTitle>
            <DialogDescription>
              {selectedClient ? "Actualiza la información del cliente" : "Completa todos los datos del nuevo cliente"}
            </DialogDescription>
          </DialogHeader>
          <ClientForm client={selectedClient} onClose={handleSaveClient} />
        </DialogContent>
      </Dialog>
    </div>
  )
}
