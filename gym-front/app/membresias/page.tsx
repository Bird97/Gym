"use client";

import { useEffect, useState } from "react";
import { SidebarNav } from "@/components/sidebar-nav";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Plus,
  Edit,
  Trash2,
  Users,
  DollarSign,
  Calendar,
  Loader2,
  AlertCircle,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { MembershipPlanForm } from "@/components/membership-plan-form";
import { AssignMembershipForm } from "@/components/assign-membership-form";
import {
  membershipService,
  MembershipPlan,
  ClientMembership,
} from "@/services/membership.service";
import { formatCOP } from "@/lib/format-currency";
import { toast } from "sonner";
import { format } from "date-fns";

// Mock data for fallback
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
    features: [
      "Acceso al gimnasio",
      "Uso de todas las máquinas",
      "Casillero incluido",
    ],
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
    features: [
      "Acceso al gimnasio",
      "Uso de todas las máquinas",
      "Casillero incluido",
      "1 clase grupal",
    ],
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
    features: [
      "Acceso al gimnasio",
      "Uso de todas las máquinas",
      "Casillero incluido",
      "Clases grupales ilimitadas",
    ],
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
    features: [
      "Acceso al gimnasio",
      "Uso de todas las máquinas",
      "Horario: 6am-2pm",
      "Casillero incluido",
    ],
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
];

export default function MembresiasPage() {
  const [isPlanDialogOpen, setIsPlanDialogOpen] = useState(false);
  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<MembershipPlan | null>(null);

  // Real data from API
  const [plans, setPlans] = useState<MembershipPlan[]>([]);
  const [memberships, setMemberships] = useState<ClientMembership[]>([]);
  const [loadingPlans, setLoadingPlans] = useState(true);
  const [loadingMemberships, setLoadingMemberships] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load data on mount and when dialogs close
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    await Promise.all([loadPlans(), loadMemberships()]);
  };

  const loadPlans = async () => {
    try {
      setLoadingPlans(true);
      setError(null);
      const data = await membershipService.getAllPlans();
      setPlans(data);
    } catch (err) {
      console.error("Error loading plans:", err);
      setError("No se pudieron cargar los planes");
      setPlans(membershipPlans as any); // Fallback to mock data
    } finally {
      setLoadingPlans(false);
    }
  };

  const loadMemberships = async () => {
    try {
      setLoadingMemberships(true);
      const data = await membershipService.getAllMemberships();
      setMemberships(data);
    } catch (err) {
      console.error("Error loading memberships:", err);
      setMemberships([]);
    } finally {
      setLoadingMemberships(false);
    }
  };

  const handleAddPlan = () => {
    setSelectedPlan(null);
    setIsPlanDialogOpen(true);
  };

  const handleEditPlan = (plan: MembershipPlan) => {
    setSelectedPlan(plan);
    setIsPlanDialogOpen(true);
  };

  const handleDeletePlan = async (planId: number) => {
    if (!confirm("¿Estás seguro que deseas eliminar este plan?")) return;

    try {
      await membershipService.deletePlan(planId);
      toast.success("Plan eliminado exitosamente");
      await loadPlans();
    } catch (error) {
      toast.error("Error al eliminar el plan");
    }
  };

  const handleDeleteMembership = async (membershipId: number) => {
    if (!confirm("¿Estás seguro que deseas cancelar esta membresía?")) return;

    try {
      await membershipService.cancelMembership(membershipId);
      toast.success("Membresía cancelada exitosamente");
      await loadMemberships();
    } catch (error) {
      toast.error("Error al cancelar la membresía");
    }
  };

  const displayPlans = plans.length > 0 ? plans : membershipPlans;
  const totalActiveMembers = memberships.filter(
    (m) => m.status === "active",
  ).length;
  const monthlyRevenue = plans.reduce((sum, plan) => {
    const planMembers = memberships.filter(
      (m) => m.plan_id === plan.id && m.status === "active",
    );
    return sum + plan.price * planMembers.length;
  }, 0);

  return (
    <div className="flex h-screen">
      <SidebarNav />

      <main className="flex-1 overflow-y-auto">
        <div className="border-b bg-card">
          <div className="flex h-16 items-center justify-between px-8">
            <h1 className="text-2xl font-semibold text-foreground">
              Gestión de Membresías
            </h1>
            <div className="flex gap-2">
              <Button
                onClick={() => setIsAssignDialogOpen(true)}
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10"
              >
                <Users className="mr-2 h-4 w-4" />
                Asignar Membresía
              </Button>
              <Button
                onClick={handleAddPlan}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Plus className="mr-2 h-4 w-4" />
                Nuevo Plan
              </Button>
            </div>
          </div>
        </div>

        <div className="p-8 space-y-6">
          {/* Error Alert */}
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Stats */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-foreground">
                      {loadingPlans ? (
                        <Loader2 className="h-6 w-6 animate-spin" />
                      ) : (
                        displayPlans.length
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Planes Disponibles
                    </p>
                  </div>
                  <Calendar className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-secondary">
                      {loadingMemberships ? (
                        <Loader2 className="h-6 w-6 animate-spin" />
                      ) : (
                        totalActiveMembers
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Miembros Activos
                    </p>
                  </div>
                  <Users className="h-8 w-8 text-secondary" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-foreground">
                      {loadingPlans || loadingMemberships ? (
                        <Loader2 className="h-6 w-6 animate-spin" />
                      ) : (
                        formatCOP(monthlyRevenue)
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Ingresos Proyectados/Mes
                    </p>
                  </div>
                  <DollarSign className="h-8 w-8 text-chart-3" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="plans" className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:w-[400px]">
              <TabsTrigger value="plans">Planes de Membresía</TabsTrigger>
              <TabsTrigger value="memberships">Membresías Activas</TabsTrigger>
            </TabsList>

            {/* Plans Tab */}
            <TabsContent value="plans" className="space-y-6 mt-6">
              {loadingPlans ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : (
                <>
                  {/* Standard Plans */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-xl font-semibold text-foreground">
                          Planes
                        </h2>
                        <p className="text-sm text-muted-foreground">
                          Gestiona tus planes de membresía
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {displayPlans.map((plan) => (
                        <Card
                          key={plan.id}
                          className="relative overflow-hidden"
                        >
                          <CardHeader>
                            <div className="flex items-start justify-between">
                              <div>
                                <CardTitle className="text-foreground">
                                  {plan.name}
                                </CardTitle>
                                <CardDescription className="mt-1">
                                  {plan.description}
                                </CardDescription>
                              </div>
                              <div className="flex gap-1">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleEditPlan(plan)}
                                  disabled={loadingPlans}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="text-destructive hover:text-destructive"
                                  onClick={() => handleDeletePlan(plan.id)}
                                  disabled={loadingPlans}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div>
                              <div className="text-3xl font-bold text-primary">
                                {formatCOP(plan.price || 0)}
                              </div>
                              <p className="text-sm text-muted-foreground">
                                por {plan.duration_days} días
                              </p>
                            </div>

                            {plan.features && plan.features.length > 0 && (
                              <div className="space-y-2">
                                {plan.features.map((feature, i) => (
                                  <div
                                    key={i}
                                    className="flex items-center gap-2 text-sm"
                                  >
                                    <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                                    <span className="text-foreground">
                                      {feature}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            )}

                            <div className="flex items-center justify-between pt-4 border-t border-border">
                              <span className="text-sm text-muted-foreground">
                                Estado
                              </span>
                              <Badge
                                variant={
                                  plan.is_active ? "default" : "secondary"
                                }
                              >
                                {plan.is_active ? "Activo" : "Inactivo"}
                              </Badge>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                    {displayPlans.length === 0 && (
                      <div className="text-center py-12">
                        <p className="text-muted-foreground">
                          No hay planes disponibles
                        </p>
                      </div>
                    )}
                  </div>
                </>
              )}
            </TabsContent>

            {/* Memberships Tab */}
            <TabsContent value="memberships" className="space-y-6 mt-6">
              {loadingMemberships ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-foreground">
                      Membresías Activas
                    </CardTitle>
                    <CardDescription>
                      Listado de todas las membresías asignadas a clientes
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {memberships.length === 0 ? (
                      <div className="text-center py-8">
                        <p className="text-muted-foreground">
                          No hay membresías asignadas
                        </p>
                      </div>
                    ) : (
                      <div className="rounded-lg border border-border overflow-hidden">
                        <table className="w-full">
                          <thead className="bg-muted/50 border-b border-border">
                            <tr>
                              <th className="px-4 py-3 text-left text-sm font-medium text-foreground">
                                Cliente
                              </th>
                              <th className="px-4 py-3 text-left text-sm font-medium text-foreground">
                                Plan
                              </th>
                              <th className="px-4 py-3 text-left text-sm font-medium text-foreground">
                                Fecha Inicio
                              </th>
                              <th className="px-4 py-3 text-left text-sm font-medium text-foreground">
                                Fecha Fin
                              </th>
                              <th className="px-4 py-3 text-left text-sm font-medium text-foreground">
                                Estado
                              </th>
                              <th className="px-4 py-3 text-left text-sm font-medium text-foreground">
                                Pago
                              </th>
                              <th className="px-4 py-3 text-left text-sm font-medium text-foreground">
                                Acciones
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-border">
                            {memberships.map((membership) => (
                              <tr
                                key={membership.id}
                                className="hover:bg-muted/30"
                              >
                                <td className="px-4 py-3 font-medium text-foreground">
                                  {membership.client_name}
                                </td>
                                <td className="px-4 py-3 text-sm text-foreground">
                                  {membership.plan_name}
                                </td>
                                <td className="px-4 py-3 text-sm text-muted-foreground">
                                  {membership.start_date
                                    ? format(
                                        new Date(membership.start_date),
                                        "dd/MM/yyyy",
                                      )
                                    : "-"}
                                </td>
                                <td className="px-4 py-3 text-sm text-muted-foreground">
                                  {membership.end_date
                                    ? format(
                                        new Date(membership.end_date),
                                        "dd/MM/yyyy",
                                      )
                                    : "-"}
                                </td>
                                <td className="px-4 py-3">
                                  <Badge
                                    variant={
                                      membership.status === "active"
                                        ? "default"
                                        : membership.status === "expired"
                                          ? "secondary"
                                          : "destructive"
                                    }
                                  >
                                    {membership.status === "active"
                                      ? "Activa"
                                      : membership.status === "expired"
                                        ? "Expirada"
                                        : "Cancelada"}
                                  </Badge>
                                </td>
                                <td className="px-4 py-3">
                                  <Badge
                                    variant={
                                      membership.payment_status === "paid"
                                        ? "default"
                                        : "secondary"
                                    }
                                  >
                                    {membership.payment_status === "paid"
                                      ? "Pagado"
                                      : "Pendiente"}
                                  </Badge>
                                </td>
                                <td className="px-4 py-3 text-sm">
                                  {membership.status === "active" && (
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="text-destructive hover:text-destructive"
                                      onClick={() =>
                                        handleDeleteMembership(membership.id)
                                      }
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Add/Edit Plan Dialog */}
      <Dialog open={isPlanDialogOpen} onOpenChange={setIsPlanDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {selectedPlan
                ? "Editar Plan de Membresía"
                : "Nuevo Plan de Membresía"}
            </DialogTitle>
            <DialogDescription>
              {selectedPlan
                ? "Actualiza la información del plan"
                : "Crea un nuevo plan de membresía"}
            </DialogDescription>
          </DialogHeader>
          <MembershipPlanForm
            initialData={selectedPlan || undefined}
            onClose={() => setIsPlanDialogOpen(false)}
            onSuccess={() => {
              loadPlans();
            }}
          />
        </DialogContent>
      </Dialog>

      {/* Assign Membership Dialog */}
      <Dialog open={isAssignDialogOpen} onOpenChange={setIsAssignDialogOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Asignar Membresía a Cliente</DialogTitle>
            <DialogDescription>
              Selecciona un cliente y un plan de membresía
            </DialogDescription>
          </DialogHeader>
          <AssignMembershipForm
            plans={plans}
            onClose={() => setIsAssignDialogOpen(false)}
            onSuccess={() => {
              loadMemberships();
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
