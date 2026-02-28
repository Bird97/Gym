"use client"

import { useState } from "react"
import { SidebarNav } from "@/components/sidebar-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Users, DollarSign, Calendar } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { MembershipPlanForm } from "@/components/membership-plan-form"
import { AssignMembershipForm } from "@/components/assign-membership-form"
import { formatCOP } from "@/lib/format-currency"

// Mock data
const membershipPlans = [
  {
    id: 1,
    name: "Diario",
    type: "standard",
    price: 15000,
    duration: 1,
    unit: "día",
    activeMembers: 12,
    description: "Acceso por un día",
    features: ["Acceso al gimnasio", "Uso de todas las máquinas"],
  },
  {
    id: 2,
    name: "Semanal",
    type: "standard",
    price: 80000,
    duration: 7,
    unit: "días",
    activeMembers: 28,
    description: "Acceso por una semana",
    features: ["Acceso al gimnasio", "Uso de todas las máquinas", "Casillero incluido"],
  },
  {
    id: 3,
    name: "Quincenal",
    type: "standard",
    price: 140000,
    duration: 15,
    unit: "días",
    activeMembers: 45,
    description: "Acceso por 15 días",
    features: ["Acceso al gimnasio", "Uso de todas las máquinas", "Casillero incluido", "1 clase grupal"],
  },
  {
    id: 4,
    name: "Mensual",
    type: "standard",
    price: 250000,
    duration: 30,
    unit: "días",
    activeMembers: 89,
    description: "Acceso por un mes",
    features: ["Acceso al gimnasio", "Uso de todas las máquinas", "Casillero incluido", "Clases grupales ilimitadas"],
  },
  {
    id: 5,
    name: "Anual",
    type: "standard",
    price: 2400000,
    duration: 365,
    unit: "días",
    activeMembers: 15,
    description: "Acceso por un año completo",
    features: [
      "Acceso al gimnasio",
      "Uso de todas las máquinas",
      "Casillero incluido",
      "Clases grupales ilimitadas",
      "1 sesión de entrenador personal al mes",
      "Descuento en productos",
    ],
  },
  {
    id: 6,
    name: "Plan Estudiante",
    type: "custom",
    price: 200000,
    duration: 30,
    unit: "días",
    activeMembers: 34,
    description: "Plan especial para estudiantes",
    features: ["Acceso al gimnasio", "Uso de todas las máquinas", "Horario: 6am-2pm", "Casillero incluido"],
  },
  {
    id: 7,
    name: "Plan Premium Pareja",
    type: "custom",
    price: 420000,
    duration: 30,
    unit: "días",
    activeMembers: 18,
    description: "Plan para dos personas",
    features: [
      "Acceso al gimnasio para 2 personas",
      "Todas las máquinas",
      "2 casilleros",
      "Clases grupales ilimitadas",
      "2 sesiones de entrenador personal al mes",
    ],
  },
]

export default function MembresiasPage() {
  const [isPlanDialogOpen, setIsPlanDialogOpen] = useState(false)
  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<any>(null)

  const handleAddPlan = () => {
    setSelectedPlan(null)
    setIsPlanDialogOpen(true)
  }

  const handleEditPlan = (plan: any) => {
    setSelectedPlan(plan)
    setIsPlanDialogOpen(true)
  }

  const totalActiveMembers = membershipPlans.reduce((sum, plan) => sum + plan.activeMembers, 0)
  const monthlyRevenue = membershipPlans.reduce((sum, plan) => {
    const monthlyPrice = plan.unit === "días" && plan.duration >= 30 ? plan.price : 0
    return sum + monthlyPrice * plan.activeMembers
  }, 0)

  return (
    <div className="flex h-screen">
      <SidebarNav />

      <main className="flex-1 overflow-y-auto">
        <div className="border-b bg-card">
          <div className="flex h-16 items-center justify-between px-8">
            <h1 className="text-2xl font-semibold text-foreground">Gestión de Membresías</h1>
            <div className="flex gap-2">
              <Button
                onClick={() => setIsAssignDialogOpen(true)}
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10"
              >
                <Users className="mr-2 h-4 w-4" />
                Asignar Membresía
              </Button>
              <Button onClick={handleAddPlan} className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Plus className="mr-2 h-4 w-4" />
                Nuevo Plan
              </Button>
            </div>
          </div>
        </div>

        <div className="p-8 space-y-6">
          {/* Stats */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-foreground">{membershipPlans.length}</div>
                    <p className="text-sm text-muted-foreground">Planes Disponibles</p>
                  </div>
                  <Calendar className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-secondary">{totalActiveMembers}</div>
                    <p className="text-sm text-muted-foreground">Miembros Activos</p>
                  </div>
                  <Users className="h-8 w-8 text-secondary" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-foreground">{formatCOP(monthlyRevenue)}</div>
                    <p className="text-sm text-muted-foreground">Ingresos Proyectados/Mes</p>
                  </div>
                  <DollarSign className="h-8 w-8 text-chart-3" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Standard Plans */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-foreground">Planes Estándar</h2>
                <p className="text-sm text-muted-foreground">Planes predefinidos para todos los clientes</p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {membershipPlans
                .filter((plan) => plan.type === "standard")
                .map((plan) => (
                  <Card key={plan.id} className="relative overflow-hidden">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-foreground">{plan.name}</CardTitle>
                          <CardDescription className="mt-1">{plan.description}</CardDescription>
                        </div>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm" onClick={() => handleEditPlan(plan)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="text-3xl font-bold text-primary">{formatCOP(plan.price)}</div>
                        <p className="text-sm text-muted-foreground">
                          por {plan.duration} {plan.unit}
                        </p>
                      </div>

                      <div className="space-y-2">
                        {plan.features.map((feature, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm">
                            <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                            <span className="text-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <span className="text-sm text-muted-foreground">Miembros activos</span>
                        <Badge variant="secondary">{plan.activeMembers}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>

          {/* Custom Plans */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-foreground">Planes Personalizados</h2>
                <p className="text-sm text-muted-foreground">Planes especiales creados por el administrador</p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {membershipPlans
                .filter((plan) => plan.type === "custom")
                .map((plan) => (
                  <Card key={plan.id} className="relative overflow-hidden border-primary/30">
                    <div className="absolute top-0 right-0 px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-bl-lg">
                      Personalizado
                    </div>
                    <CardHeader className="pt-8">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-foreground">{plan.name}</CardTitle>
                          <CardDescription className="mt-1">{plan.description}</CardDescription>
                        </div>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm" onClick={() => handleEditPlan(plan)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="text-3xl font-bold text-primary">{formatCOP(plan.price)}</div>
                        <p className="text-sm text-muted-foreground">
                          por {plan.duration} {plan.unit}
                        </p>
                      </div>

                      <div className="space-y-2">
                        {plan.features.map((feature, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm">
                            <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                            <span className="text-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <span className="text-sm text-muted-foreground">Miembros activos</span>
                        <Badge variant="secondary">{plan.activeMembers}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>

          {/* Pricing Comparison Table */}
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Comparación de Precios</CardTitle>
              <CardDescription>Vista rápida de todos los planes disponibles</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border border-border overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50 border-b border-border">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Plan</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Tipo</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Duración</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Precio</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Precio/Día</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Miembros</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Ingresos</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {membershipPlans.map((plan) => {
                      const pricePerDay = Math.round(plan.price / plan.duration)
                      const revenue = plan.price * plan.activeMembers

                      return (
                        <tr key={plan.id} className="hover:bg-muted/30">
                          <td className="px-4 py-3 font-medium text-foreground">{plan.name}</td>
                          <td className="px-4 py-3">
                            <Badge variant={plan.type === "standard" ? "outline" : "default"}>
                              {plan.type === "standard" ? "Estándar" : "Personalizado"}
                            </Badge>
                          </td>
                          <td className="px-4 py-3 text-sm text-foreground">
                            {plan.duration} {plan.unit}
                          </td>
                          <td className="px-4 py-3 font-semibold text-foreground">{formatCOP(plan.price)}</td>
                          <td className="px-4 py-3 text-sm text-muted-foreground">{formatCOP(pricePerDay)}</td>
                          <td className="px-4 py-3 text-sm text-foreground">{plan.activeMembers}</td>
                          <td className="px-4 py-3 font-semibold text-secondary">{formatCOP(revenue)}</td>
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

      {/* Add/Edit Plan Dialog */}
      <Dialog open={isPlanDialogOpen} onOpenChange={setIsPlanDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedPlan ? "Editar Plan de Membresía" : "Nuevo Plan de Membresía"}</DialogTitle>
            <DialogDescription>
              {selectedPlan ? "Actualiza la información del plan" : "Crea un nuevo plan de membresía personalizado"}
            </DialogDescription>
          </DialogHeader>
          <MembershipPlanForm plan={selectedPlan} onClose={() => setIsPlanDialogOpen(false)} />
        </DialogContent>
      </Dialog>

      {/* Assign Membership Dialog */}
      <Dialog open={isAssignDialogOpen} onOpenChange={setIsAssignDialogOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Asignar Membresía a Cliente</DialogTitle>
            <DialogDescription>Selecciona un cliente y un plan de membresía</DialogDescription>
          </DialogHeader>
          <AssignMembershipForm onClose={() => setIsAssignDialogOpen(false)} />
        </DialogContent>
      </Dialog>
    </div>
  )
}
