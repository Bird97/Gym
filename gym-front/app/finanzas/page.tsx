"use client"

import { useState } from "react"
import { SidebarNav } from "@/components/sidebar-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Plus,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Calendar,
  Download,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ExpenseForm } from "@/components/expense-form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Mock data
const ingresos = [
  {
    id: 1,
    type: "income",
    concept: "Membresía Mensual",
    client: "María González",
    amount: 2500,
    date: "2024-01-08",
    paymentMethod: "Tarjeta",
    status: "completed",
  },
  {
    id: 2,
    type: "income",
    concept: "Membresía Anual",
    client: "Carlos Ruiz",
    amount: 24000,
    date: "2024-01-08",
    paymentMethod: "Transferencia",
    status: "completed",
  },
  {
    id: 3,
    type: "income",
    concept: "Membresía Semanal",
    client: "Ana Martínez",
    amount: 800,
    date: "2024-01-07",
    paymentMethod: "Efectivo",
    status: "completed",
  },
  {
    id: 4,
    type: "income",
    concept: "Membresía 15nal",
    client: "Luis Torres",
    amount: 1400,
    date: "2024-01-07",
    paymentMethod: "Tarjeta",
    status: "completed",
  },
  {
    id: 5,
    type: "income",
    concept: "Membresía Mensual",
    client: "Pedro Sánchez",
    amount: 2500,
    date: "2024-01-06",
    paymentMethod: "Efectivo",
    status: "completed",
  },
]

const gastos = [
  {
    id: 1,
    type: "expense",
    concept: "Mantenimiento Cinta #3",
    category: "Mantenimiento",
    amount: 1500,
    date: "2024-01-05",
    paymentMethod: "Transferencia",
    status: "paid",
    notes: "Cambio de banda y lubricación",
  },
  {
    id: 2,
    type: "expense",
    concept: "Mantenimiento Bicicleta #7",
    category: "Mantenimiento",
    amount: 800,
    date: "2024-01-04",
    paymentMethod: "Efectivo",
    status: "paid",
    notes: "Ajuste de pedales y asiento",
  },
  {
    id: 3,
    type: "expense",
    concept: "Electricidad",
    category: "Servicios",
    amount: 4500,
    date: "2024-01-03",
    paymentMethod: "Transferencia",
    status: "paid",
  },
  {
    id: 4,
    type: "expense",
    concept: "Productos de limpieza",
    category: "Insumos",
    amount: 650,
    date: "2024-01-02",
    paymentMethod: "Efectivo",
    status: "paid",
  },
  {
    id: 5,
    type: "expense",
    concept: "Reparación Prensa de Piernas",
    category: "Mantenimiento",
    amount: 2200,
    date: "2024-01-02",
    paymentMethod: "Tarjeta",
    status: "pending",
    notes: "Reemplazo de cable y polea",
  },
]

export default function FinanzasPage() {
  const [isExpenseDialogOpen, setIsExpenseDialogOpen] = useState(false)
  const [selectedPeriod, setSelectedPeriod] = useState("month")

  const totalIngresos = ingresos.reduce((sum, item) => sum + item.amount, 0)
  const totalGastos = gastos.reduce((sum, item) => sum + item.amount, 0)
  const balance = totalIngresos - totalGastos
  const mantenimientoGastos = gastos.filter((g) => g.category === "Mantenimiento").reduce((sum, g) => sum + g.amount, 0)

  return (
    <div className="flex h-screen">
      <SidebarNav />

      <main className="flex-1 overflow-y-auto">
        <div className="border-b bg-card">
          <div className="flex h-16 items-center justify-between px-8">
            <h1 className="text-2xl font-semibold text-foreground">Control Financiero</h1>
            <div className="flex gap-2">
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">Esta Semana</SelectItem>
                  <SelectItem value="month">Este Mes</SelectItem>
                  <SelectItem value="quarter">Este Trimestre</SelectItem>
                  <SelectItem value="year">Este Año</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Exportar
              </Button>
              <Button
                onClick={() => setIsExpenseDialogOpen(true)}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Plus className="mr-2 h-4 w-4" />
                Registrar Gasto
              </Button>
            </div>
          </div>
        </div>

        <div className="p-8 space-y-6">
          {/* Financial Summary Cards */}
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Ingresos Totales</p>
                    <div className="text-2xl font-bold text-secondary">${totalIngresos.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                      <ArrowUpRight className="h-3 w-3 text-secondary" />
                      <span className="text-secondary">+12%</span> vs periodo anterior
                    </p>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-secondary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Gastos Totales</p>
                    <div className="text-2xl font-bold text-destructive">${totalGastos.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                      <ArrowDownRight className="h-3 w-3 text-destructive" />
                      <span className="text-destructive">+5%</span> vs periodo anterior
                    </p>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-destructive/10 flex items-center justify-center">
                    <TrendingDown className="h-6 w-6 text-destructive" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Balance Neto</p>
                    <div className={`text-2xl font-bold ${balance >= 0 ? "text-primary" : "text-destructive"}`}>
                      ${balance.toLocaleString()}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Margen: {((balance / totalIngresos) * 100).toFixed(1)}%
                    </p>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <DollarSign className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Mantenimiento</p>
                    <div className="text-2xl font-bold text-chart-3">${mantenimientoGastos.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {((mantenimientoGastos / totalGastos) * 100).toFixed(1)}% del total
                    </p>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-chart-3/10 flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-chart-3" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Transactions Tabs */}
          <Tabs defaultValue="all" className="space-y-4">
            <TabsList>
              <TabsTrigger value="all">Todas las Transacciones</TabsTrigger>
              <TabsTrigger value="income">Ingresos</TabsTrigger>
              <TabsTrigger value="expenses">Gastos</TabsTrigger>
            </TabsList>

            {/* All Transactions */}
            <TabsContent value="all" className="space-y-4">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-foreground">Historial de Transacciones</CardTitle>
                      <CardDescription>Registro completo de ingresos y gastos</CardDescription>
                    </div>
                    <Button variant="outline" size="sm">
                      <Filter className="mr-2 h-4 w-4" />
                      Filtrar
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg border border-border overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-muted/50 border-b border-border">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Fecha</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Tipo</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Concepto</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Detalles</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Método</th>
                          <th className="px-4 py-3 text-right text-sm font-medium text-foreground">Monto</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {[...ingresos, ...gastos]
                          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                          .map((transaction) => (
                            <tr key={`${transaction.type}-${transaction.id}`} className="hover:bg-muted/30">
                              <td className="px-4 py-3 text-sm text-foreground">
                                {new Date(transaction.date).toLocaleDateString("es-MX", {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                })}
                              </td>
                              <td className="px-4 py-3">
                                <Badge variant={transaction.type === "income" ? "default" : "destructive"}>
                                  {transaction.type === "income" ? "Ingreso" : "Gasto"}
                                </Badge>
                              </td>
                              <td className="px-4 py-3">
                                <div>
                                  <p className="font-medium text-foreground">{transaction.concept}</p>
                                  {"category" in transaction && (
                                    <p className="text-xs text-muted-foreground">{transaction.category}</p>
                                  )}
                                </div>
                              </td>
                              <td className="px-4 py-3 text-sm text-muted-foreground">
                                {"client" in transaction ? transaction.client : transaction.notes || "-"}
                              </td>
                              <td className="px-4 py-3">
                                <span className="text-sm text-foreground">{transaction.paymentMethod}</span>
                              </td>
                              <td className="px-4 py-3 text-right">
                                <span
                                  className={`font-semibold ${transaction.type === "income" ? "text-secondary" : "text-destructive"}`}
                                >
                                  {transaction.type === "income" ? "+" : "-"}${transaction.amount.toLocaleString()}
                                </span>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Income Tab */}
            <TabsContent value="income" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-foreground">Ingresos por Membresías</CardTitle>
                  <CardDescription>Historial de pagos recibidos</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg border border-border overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-muted/50 border-b border-border">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Fecha</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Cliente</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Membresía</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Método de Pago</th>
                          <th className="px-4 py-3 text-right text-sm font-medium text-foreground">Monto</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {ingresos.map((ingreso) => (
                          <tr key={ingreso.id} className="hover:bg-muted/30">
                            <td className="px-4 py-3 text-sm text-foreground">
                              {new Date(ingreso.date).toLocaleDateString("es-MX")}
                            </td>
                            <td className="px-4 py-3 font-medium text-foreground">{ingreso.client}</td>
                            <td className="px-4 py-3 text-sm text-foreground">{ingreso.concept}</td>
                            <td className="px-4 py-3 text-sm text-muted-foreground">{ingreso.paymentMethod}</td>
                            <td className="px-4 py-3 text-right font-semibold text-secondary">
                              +${ingreso.amount.toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot className="bg-muted/50 border-t border-border">
                        <tr>
                          <td colSpan={4} className="px-4 py-3 text-sm font-semibold text-foreground">
                            Total Ingresos
                          </td>
                          <td className="px-4 py-3 text-right text-lg font-bold text-secondary">
                            ${totalIngresos.toLocaleString()}
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Expenses Tab */}
            <TabsContent value="expenses" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-foreground">Gastos Operativos</CardTitle>
                  <CardDescription>Registro de gastos y mantenimientos</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg border border-border overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-muted/50 border-b border-border">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Fecha</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Concepto</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Categoría</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Notas</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Estado</th>
                          <th className="px-4 py-3 text-right text-sm font-medium text-foreground">Monto</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {gastos.map((gasto) => (
                          <tr key={gasto.id} className="hover:bg-muted/30">
                            <td className="px-4 py-3 text-sm text-foreground">
                              {new Date(gasto.date).toLocaleDateString("es-MX")}
                            </td>
                            <td className="px-4 py-3 font-medium text-foreground">{gasto.concept}</td>
                            <td className="px-4 py-3">
                              <Badge variant="outline">{gasto.category}</Badge>
                            </td>
                            <td className="px-4 py-3 text-sm text-muted-foreground">{gasto.notes || "-"}</td>
                            <td className="px-4 py-3">
                              <Badge variant={gasto.status === "paid" ? "default" : "secondary"}>
                                {gasto.status === "paid" ? "Pagado" : "Pendiente"}
                              </Badge>
                            </td>
                            <td className="px-4 py-3 text-right font-semibold text-destructive">
                              -${gasto.amount.toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot className="bg-muted/50 border-t border-border">
                        <tr>
                          <td colSpan={5} className="px-4 py-3 text-sm font-semibold text-foreground">
                            Total Gastos
                          </td>
                          <td className="px-4 py-3 text-right text-lg font-bold text-destructive">
                            -${totalGastos.toLocaleString()}
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </CardContent>
              </Card>

              {/* Expense Breakdown by Category */}
              <div className="grid gap-4 md:grid-cols-3">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Mantenimiento</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">${mantenimientoGastos.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {gastos.filter((g) => g.category === "Mantenimiento").length} transacciones
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Servicios</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">
                      $
                      {gastos
                        .filter((g) => g.category === "Servicios")
                        .reduce((sum, g) => sum + g.amount, 0)
                        .toLocaleString()}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {gastos.filter((g) => g.category === "Servicios").length} transacciones
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Insumos</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">
                      $
                      {gastos
                        .filter((g) => g.category === "Insumos")
                        .reduce((sum, g) => sum + g.amount, 0)
                        .toLocaleString()}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {gastos.filter((g) => g.category === "Insumos").length} transacciones
                    </p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Add Expense Dialog */}
      <Dialog open={isExpenseDialogOpen} onOpenChange={setIsExpenseDialogOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Registrar Gasto</DialogTitle>
            <DialogDescription>Ingresa los detalles del gasto o mantenimiento realizado</DialogDescription>
          </DialogHeader>
          <ExpenseForm onClose={() => setIsExpenseDialogOpen(false)} />
        </DialogContent>
      </Dialog>
    </div>
  )
}
