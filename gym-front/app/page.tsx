"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SidebarNav } from "@/components/sidebar-nav";
import {
  Users,
  DollarSign,
  TrendingUp,
  Activity,
  AlertCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatCOP } from "@/lib/format-currency";
import { dashboardService } from "@/services/dashboard.service";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";

export default function DashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardStats();
  }, []);

  const loadDashboardStats = async () => {
    try {
      setLoading(true);
      const data = await dashboardService.getStats();
      setStats(data);
    } catch (error) {
      toast.error("Error al cargar estadísticas del dashboard");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="flex h-screen">
      <SidebarNav />

      <main className="flex-1 overflow-y-auto">
        <div className="border-b bg-card">
          <div className="flex h-16 items-center px-8">
            <h1 className="text-2xl font-semibold text-foreground">
              Dashboard
            </h1>
          </div>
        </div>

        <div className="p-8 space-y-8">
          {/* Stats Cards */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Clientes Activos
                </CardTitle>
                <Users className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">
                  {stats?.active_clients || 0}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Miembros del gimnasio
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Ingresos Mensuales
                </CardTitle>
                <DollarSign className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">
                  {formatCOP(stats?.monthly_revenue || 0)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Últimos 30 días
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Membresías Activas
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">
                  {stats?.active_memberships || 0}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Membresías en vigor
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Máquinas Operativas
                </CardTitle>
                <Activity className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">
                  {stats?.operational_machines || 0}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Entrenadores activos: {stats?.active_trainers || 0}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions & Alerts */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">
                  Membresías por Vencer
                </CardTitle>
                <CardDescription>Próximos 7 días</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "María González", plan: "Mensual", days: 2 },
                    { name: "Carlos Ruiz", plan: "Mensual", days: 3 },
                    { name: "Ana Martínez", plan: "Semanal", days: 1 },
                    { name: "Luis Torres", plan: "15nal", days: 5 },
                  ].map((client, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0"
                    >
                      <div>
                        <p className="font-medium text-foreground">
                          {client.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {client.plan}
                        </p>
                      </div>
                      <Badge
                        variant={client.days <= 2 ? "destructive" : "secondary"}
                      >
                        {client.days} {client.days === 1 ? "día" : "días"}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">
                  Mantenimiento Próximo
                </CardTitle>
                <CardDescription>
                  Máquinas que requieren atención
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      name: "Cinta #3",
                      type: "Mantenimiento preventivo",
                      days: 3,
                      cost: 150000,
                    },
                    {
                      name: "Bicicleta #7",
                      type: "Revisión",
                      days: 5,
                      cost: 80000,
                    },
                    {
                      name: "Prensa de Piernas",
                      type: "Ajuste",
                      days: 7,
                      cost: 120000,
                    },
                  ].map((machine, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 border-b border-border pb-3 last:border-0 last:pb-0"
                    >
                      <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
                      <div className="flex-1">
                        <p className="font-medium text-foreground">
                          {machine.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {machine.type}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-foreground">
                          {formatCOP(machine.cost)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {machine.days}d
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">
                Actividad Reciente
              </CardTitle>
              <CardDescription>Últimas acciones en el sistema</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    action: "Nuevo cliente registrado",
                    user: "Pedro Sánchez",
                    time: "Hace 5 min",
                    type: "user",
                  },
                  {
                    action: "Pago recibido",
                    user: "Laura Jiménez - Membresía Mensual",
                    time: "Hace 15 min",
                    type: "payment",
                  },
                  {
                    action: "Entrada registrada",
                    user: "Miguel Ángel",
                    time: "Hace 23 min",
                    type: "access",
                  },
                  {
                    action: "Mantenimiento completado",
                    user: "Cinta #5",
                    time: "Hace 1 hora",
                    type: "maintenance",
                  },
                ].map((activity, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 border-b border-border pb-3 last:border-0 last:pb-0"
                  >
                    <div
                      className={cn(
                        "mt-0.5 h-2 w-2 rounded-full",
                        activity.type === "user" && "bg-primary",
                        activity.type === "payment" && "bg-secondary",
                        activity.type === "access" && "bg-accent",
                        activity.type === "maintenance" && "bg-chart-3",
                      )}
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">
                        {activity.action}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {activity.user}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {activity.time}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
