"use client"

import { Suspense, useEffect, useState } from "react"
import { Spinner } from "@/components/ui/spinner"
import { SidebarNav } from "@/components/sidebar-nav"
import { UserCircle, Users, DollarSign, Clock, Star, MoreVertical, Plus, Edit, Trash2, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { TrainerForm } from "@/components/trainer-form"
import { TrainerSchedule } from "@/components/trainer-schedule"
import { trainerService, type Trainer } from "@/services/trainer.service"
import { toast } from "sonner"

export default function EntrenadoresPage() {
  return (
    <Suspense fallback={<Spinner />}>
      <EntrenadoresContent />
    </Suspense>
  )
}

function EntrenadoresContent() {
  const [trainers, setTrainers] = useState<Trainer[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadTrainers()
  }, [])

  const loadTrainers = async () => {
    try {
      setLoading(true)
      const data = await trainerService.getAll()
      setTrainers(data)
    } catch (error) {
      toast.error('Error al cargar entrenadores')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  // Calcular estadísticas
  const totalTrainers = trainers.length
  const activeTrainers = trainers.filter(t => t.status === 'active').length
  const totalClients = trainers.reduce((sum, t) => sum + (t.active_clients || 0), 0)
  const monthlyIncome = trainers.reduce((sum, t) => sum + (t.monthly_rate || 0) * (t.active_clients || 0), 0)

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
          <div className="flex h-16 items-center px-8">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">Entrenadores</h1>
              <p className="text-sm text-muted-foreground">Gestiona los entrenadores y sus horarios</p>
            </div>
          </div>
        </div>

        <div className="p-8">
          {/* Estadísticas */}
          <div className="grid gap-4 md:grid-cols-4 mb-8">
            <div className="rounded-lg border bg-card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Entrenadores</p>
                  <p className="text-2xl font-bold text-foreground">{totalTrainers}</p>
                </div>
                <UserCircle className="h-8 w-8 text-muted-foreground" />
              </div>
            </div>

            <div className="rounded-lg border bg-card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Activos Hoy</p>
                  <p className="text-2xl font-bold text-foreground">{activeTrainers}</p>
                </div>
                <div className="h-8 w-8 rounded-full bg-green-500/10 flex items-center justify-center">
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                </div>
              </div>
            </div>

            <div className="rounded-lg border bg-card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Clientes Asignados</p>
                  <p className="text-2xl font-bold text-foreground">{totalClients}</p>
                </div>
                <Users className="h-8 w-8 text-muted-foreground" />
              </div>
            </div>

            <div className="rounded-lg border bg-card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Ingresos Mes</p>
                  <p className="text-2xl font-bold text-foreground">
                    {new Intl.NumberFormat("es-CO", {
                      style: "currency",
                      currency: "COP",
                      minimumFractionDigits: 0,
                    }).format(monthlyIncome)}
                  </p>
                </div>
                <DollarSign className="h-8 w-8 text-muted-foreground" />
              </div>
            </div>
          </div>

          {/* Lista de Entrenadores */}
          <EntrenadorList trainers={trainers} onUpdate={loadTrainers} />
        </div>
      </main>
    </div>
  )
}

function EntrenadorList({ trainers, onUpdate }: { trainers: Trainer[]; onUpdate: () => void }) {
  const [openDialog, setOpenDialog] = useState(false)
  const [openSchedule, setOpenSchedule] = useState(false)
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null)

  const handleDelete = async (id: number) => {
    if (!confirm('¿Estás seguro de eliminar este entrenador?')) return

    try {
      await trainerService.delete(id)
      toast.success('Entrenador eliminado exitosamente')
      onUpdate()
    } catch (error) {
      toast.error('Error al eliminar entrenador')
      console.error(error)
    }
  }

  const handleSave = () => {
    setOpenDialog(false)
    setSelectedTrainer(null)
    onUpdate()
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">Lista de Entrenadores</h2>
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <DialogTrigger asChild>
            <Button onClick={() => setSelectedTrainer(null)}>
              <Plus className="mr-2 h-4 w-4" />
              Agregar Entrenador
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{selectedTrainer ? "Editar Entrenador" : "Nuevo Entrenador"}</DialogTitle>
            </DialogHeader>
            <TrainerForm trainer={selectedTrainer} onClose={handleSave} />
          </DialogContent>
        </Dialog>
      </div>

      {trainers.length === 0 ? (
        <div className="text-center py-12 border rounded-lg bg-card">
          <p className="text-muted-foreground">No hay entrenadores registrados</p>
          <p className="text-sm text-muted-foreground mt-2">Agrega tu primer entrenador para comenzar</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
          {trainers.map((trainer) => (
            <div key={trainer.id} className="rounded-lg border bg-card p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <img
                    src={trainer.image || "/placeholder.svg"}
                    alt={trainer.name}
                    className="h-16 w-16 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-semibold text-foreground">{trainer.name}</h3>
                    <p className="text-sm text-muted-foreground">{trainer.specialty}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{trainer.rating || 0}</span>
                    </div>
                  </div>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      onClick={() => {
                        setSelectedTrainer(trainer)
                        setOpenDialog(true)
                      }}
                    >
                      <Edit className="mr-2 h-4 w-4" />
                      Editar
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => {
                        setSelectedTrainer(trainer)
                        setOpenSchedule(true)
                      }}
                    >
                      <Calendar className="mr-2 h-4 w-4" />
                      Ver Horarios
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      className="text-destructive"
                      onClick={() => handleDelete(trainer.id)}
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Eliminar
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Clientes activos</span>
                  <span className="font-medium text-foreground">{trainer.active_clients || 0}</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Sesión individual</span>
                  <span className="font-medium text-foreground">
                    {new Intl.NumberFormat("es-CO", {
                      style: "currency",
                      currency: "COP",
                      minimumFractionDigits: 0,
                    }).format(trainer.session_rate || 0)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Plan mensual</span>
                  <span className="font-medium text-foreground">
                    {new Intl.NumberFormat("es-CO", {
                      style: "currency",
                      currency: "COP",
                      minimumFractionDigits: 0,
                    }).format(trainer.monthly_rate || 0)}
                  </span>
                </div>

                {trainer.certifications && (
                  <div className="pt-3 border-t">
                    <p className="text-xs text-muted-foreground mb-2">Certificaciones</p>
                    <div className="flex flex-wrap gap-2">
                      {trainer.certifications.split(',').map((cert, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {cert.trim()}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-transparent"
                    onClick={() => {
                      setSelectedTrainer(trainer)
                      setOpenSchedule(true)
                    }}
                  >
                    <Clock className="mr-2 h-4 w-4" />
                    Horarios
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    <Users className="mr-2 h-4 w-4" />
                    Clientes
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Dialog para ver/editar horarios */}
      <Dialog open={openSchedule} onOpenChange={setOpenSchedule}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Horarios de {selectedTrainer?.name}</DialogTitle>
          </DialogHeader>
          {selectedTrainer && <TrainerSchedule trainer={selectedTrainer} onClose={() => setOpenSchedule(false)} />}
        </DialogContent>
      </Dialog>
    </div>
  )
}
