"use client"

import { useState } from "react"
import { SidebarNav } from "@/components/sidebar-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, UserCheck, UserX, TrendingUp, Download, Filter, LogIn, LogOut } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const accessLogs = [
  {
    id: 1,
    clientId: 1,
    clientName: "María González",
    membershipType: "Mensual",
    type: "entry",
    timestamp: "2024-01-08T08:15:23",
    method: "Huella",
    status: "success",
  },
  {
    id: 2,
    clientId: 2,
    clientName: "Carlos Ruiz",
    membershipType: "Anual",
    type: "entry",
    timestamp: "2024-01-08T08:22:45",
    method: "Huella",
    status: "success",
  },
  {
    id: 3,
    clientId: 1,
    clientName: "María González",
    membershipType: "Mensual",
    type: "exit",
    timestamp: "2024-01-08T10:30:12",
    method: "Huella",
    status: "success",
  },
  {
    id: 4,
    clientId: 3,
    clientName: "Ana Martínez",
    membershipType: "Semanal",
    type: "entry",
    timestamp: "2024-01-08T09:05:33",
    method: "Huella",
    status: "success",
  },
  {
    id: 5,
    clientId: 4,
    clientName: "Luis Torres",
    membershipType: "15nal",
    type: "entry",
    timestamp: "2024-01-08T09:15:20",
    method: "Huella",
    status: "denied",
    reason: "Membresía vencida",
  },
  {
    id: 6,
    clientId: 5,
    clientName: "Pedro Sánchez",
    membershipType: "Mensual",
    type: "entry",
    timestamp: "2024-01-08T07:45:10",
    method: "Huella",
    status: "success",
  },
  {
    id: 7,
    clientId: 3,
    clientName: "Ana Martínez",
    membershipType: "Semanal",
    type: "exit",
    timestamp: "2024-01-08T10:50:05",
    method: "Huella",
    status: "success",
  },
  {
    id: 8,
    clientId: 6,
    clientName: "Laura Jiménez",
    membershipType: "Mensual",
    type: "entry",
    timestamp: "2024-01-08T10:00:45",
    method: "Huella",
    status: "success",
  },
  {
    id: 9,
    clientId: 2,
    clientName: "Carlos Ruiz",
    membershipType: "Anual",
    type: "exit",
    timestamp: "2024-01-08T11:15:30",
    method: "Huella",
    status: "success",
  },
  {
    id: 10,
    clientName: "Usuario Desconocido",
    type: "entry",
    timestamp: "2024-01-08T11:30:22",
    method: "Huella",
    status: "denied",
    reason: "Huella no reconocida",
  },
]

const todayEntries = accessLogs.filter((log) => log.type === "entry" && log.status === "success").length
const todayExits = accessLogs.filter((log) => log.type === "exit" && log.status === "success").length
const currentlyInside = todayEntries - todayExits
const deniedAccess = accessLogs.filter((log) => log.status === "denied").length

export default function AccesoContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDate, setSelectedDate] = useState("today")

  return (
    <div className="flex h-screen">
      <SidebarNav />

      <main className="flex-1 overflow-y-auto">
        <div className="border-b bg-card">
          <div className="flex h-16 items-center justify-between px-8">
            <h1 className="text-2xl font-semibold text-foreground">Control de Entradas y Salidas</h1>
            <div className="flex gap-2">
              <Select value={selectedDate} onValueChange={setSelectedDate}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Hoy</SelectItem>
                  <SelectItem value="week">Esta Semana</SelectItem>
                  <SelectItem value="month">Este Mes</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Exportar
              </Button>
            </div>
          </div>
        </div>

        <div className="p-8 space-y-6">
          {/* Stats Cards */}
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-secondary">{todayEntries}</div>
                    <p className="text-sm text-muted-foreground">Entradas Hoy</p>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center">
                    <LogIn className="h-6 w-6 text-secondary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-foreground">{todayExits}</div>
                    <p className="text-sm text-muted-foreground">Salidas Hoy</p>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                    <LogOut className="h-6 w-6 text-foreground" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-primary">{currentlyInside}</div>
                    <p className="text-sm text-muted-foreground">Dentro del Gimnasio</p>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <UserCheck className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-destructive">{deniedAccess}</div>
                    <p className="text-sm text-muted-foreground">Accesos Denegados</p>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-destructive/10 flex items-center justify-center">
                    <UserX className="h-6 w-6 text-destructive" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Peak Hours Chart */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-foreground">Horas Pico</CardTitle>
                  <CardDescription>Distribución de visitas por hora del día</CardDescription>
                </div>
                <TrendingUp className="h-5 w-5 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between gap-2 h-48">
                {[
                  { hour: "6am", visits: 8 },
                  { hour: "7am", visits: 15 },
                  { hour: "8am", visits: 22 },
                  { hour: "9am", visits: 18 },
                  { hour: "10am", visits: 12 },
                  { hour: "11am", visits: 10 },
                  { hour: "12pm", visits: 8 },
                  { hour: "1pm", visits: 7 },
                  { hour: "2pm", visits: 9 },
                  { hour: "3pm", visits: 11 },
                  { hour: "4pm", visits: 16 },
                  { hour: "5pm", visits: 25 },
                  { hour: "6pm", visits: 30 },
                  { hour: "7pm", visits: 28 },
                  { hour: "8pm", visits: 20 },
                  { hour: "9pm", visits: 14 },
                ].map((data, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full bg-primary/20 hover:bg-primary/30 transition-colors rounded-t"
                      style={{ height: `${(data.visits / 30) * 100}%`, minHeight: "8px" }}
                    />
                    <span className="text-xs text-muted-foreground">{data.hour}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Access Logs */}
          <Tabs defaultValue="all" className="space-y-4">
            <div className="flex items-center justify-between">
              <TabsList>
                <TabsTrigger value="all">Todos</TabsTrigger>
                <TabsTrigger value="entries">Entradas</TabsTrigger>
                <TabsTrigger value="exits">Salidas</TabsTrigger>
                <TabsTrigger value="denied">Denegados</TabsTrigger>
              </TabsList>

              <div className="flex gap-2">
                <div className="relative w-80">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Buscar por nombre..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <Button variant="outline" size="sm">
                  <Filter className="mr-2 h-4 w-4" />
                  Filtros
                </Button>
              </div>
            </div>

            <TabsContent value="all" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-foreground">Registro de Accesos</CardTitle>
                  <CardDescription>Historial completo de entradas y salidas</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg border border-border overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-muted/50 border-b border-border">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Hora</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Cliente</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Membresía</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Tipo</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Método</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Estado</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Notas</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {accessLogs
                          .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                          .map((log) => (
                            <tr key={log.id} className="hover:bg-muted/30">
                              <td className="px-4 py-3 text-sm text-foreground">
                                {new Date(log.timestamp).toLocaleTimeString("es-MX", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </td>
                              <td className="px-4 py-3">
                                <p className="font-medium text-foreground">{log.clientName}</p>
                                {log.clientId && <p className="text-xs text-muted-foreground">ID: {log.clientId}</p>}
                              </td>
                              <td className="px-4 py-3">
                                {log.membershipType ? (
                                  <Badge variant="outline">{log.membershipType}</Badge>
                                ) : (
                                  <span className="text-sm text-muted-foreground">-</span>
                                )}
                              </td>
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-2">
                                  {log.type === "entry" ? (
                                    <>
                                      <LogIn className="h-4 w-4 text-secondary" />
                                      <span className="text-sm text-secondary font-medium">Entrada</span>
                                    </>
                                  ) : (
                                    <>
                                      <LogOut className="h-4 w-4 text-muted-foreground" />
                                      <span className="text-sm text-muted-foreground font-medium">Salida</span>
                                    </>
                                  )}
                                </div>
                              </td>
                              <td className="px-4 py-3 text-sm text-foreground">{log.method}</td>
                              <td className="px-4 py-3">
                                <Badge variant={log.status === "success" ? "default" : "destructive"}>
                                  {log.status === "success" ? "Autorizado" : "Denegado"}
                                </Badge>
                              </td>
                              <td className="px-4 py-3 text-sm text-muted-foreground">{log.reason || "-"}</td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="entries" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-foreground">Entradas Registradas</CardTitle>
                  <CardDescription>Solo entradas al gimnasio</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg border border-border overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-muted/50 border-b border-border">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Hora</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Cliente</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Membresía</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Estado</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {accessLogs
                          .filter((log) => log.type === "entry")
                          .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                          .map((log) => (
                            <tr key={log.id} className="hover:bg-muted/30">
                              <td className="px-4 py-3 text-sm text-foreground">
                                {new Date(log.timestamp).toLocaleTimeString("es-MX", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </td>
                              <td className="px-4 py-3 font-medium text-foreground">{log.clientName}</td>
                              <td className="px-4 py-3">
                                {log.membershipType ? (
                                  <Badge variant="outline">{log.membershipType}</Badge>
                                ) : (
                                  <span className="text-sm text-muted-foreground">-</span>
                                )}
                              </td>
                              <td className="px-4 py-3">
                                <Badge variant={log.status === "success" ? "default" : "destructive"}>
                                  {log.status === "success" ? "Autorizado" : "Denegado"}
                                </Badge>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="exits" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-foreground">Salidas Registradas</CardTitle>
                  <CardDescription>Solo salidas del gimnasio</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg border border-border overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-muted/50 border-b border-border">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Hora</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Cliente</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Membresía</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Estado</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {accessLogs
                          .filter((log) => log.type === "exit")
                          .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                          .map((log) => (
                            <tr key={log.id} className="hover:bg-muted/30">
                              <td className="px-4 py-3 text-sm text-foreground">
                                {new Date(log.timestamp).toLocaleTimeString("es-MX", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </td>
                              <td className="px-4 py-3 font-medium text-foreground">{log.clientName}</td>
                              <td className="px-4 py-3">
                                <Badge variant="outline">{log.membershipType}</Badge>
                              </td>
                              <td className="px-4 py-3">
                                <Badge>Registrado</Badge>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="denied" className="space-y-4">
              <Card className="border-destructive/50">
                <CardHeader>
                  <CardTitle className="text-destructive">Accesos Denegados</CardTitle>
                  <CardDescription>Intentos de acceso rechazados</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg border border-border overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-muted/50 border-b border-border">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Hora</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Identificación</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Razón</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Estado</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {accessLogs
                          .filter((log) => log.status === "denied")
                          .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                          .map((log) => (
                            <tr key={log.id} className="hover:bg-muted/30">
                              <td className="px-4 py-3 text-sm text-foreground">
                                {new Date(log.timestamp).toLocaleTimeString("es-MX", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </td>
                              <td className="px-4 py-3 font-medium text-foreground">{log.clientName}</td>
                              <td className="px-4 py-3 text-sm text-destructive">{log.reason}</td>
                              <td className="px-4 py-3">
                                <Badge variant="destructive">Denegado</Badge>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Currently Inside */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-foreground">Clientes Actualmente en el Gimnasio</CardTitle>
                  <CardDescription>Lista de personas que han entrado pero no han registrado salida</CardDescription>
                </div>
                <Badge variant="secondary" className="text-lg px-3 py-1">
                  {currentlyInside} personas
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {accessLogs
                  .filter((log) => log.type === "entry" && log.status === "success")
                  .filter(
                    (entry) =>
                      !accessLogs.some(
                        (exit) =>
                          exit.type === "exit" &&
                          exit.clientId === entry.clientId &&
                          new Date(exit.timestamp) > new Date(entry.timestamp),
                      ),
                  )
                  .map((log) => (
                    <div
                      key={log.id}
                      className="flex items-center justify-between p-3 rounded-lg border border-border bg-card"
                    >
                      <div>
                        <p className="font-medium text-foreground">{log.clientName}</p>
                        <p className="text-sm text-muted-foreground">
                          Entrada:{" "}
                          {new Date(log.timestamp).toLocaleTimeString("es-MX", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                      <Badge variant="outline">{log.membershipType}</Badge>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
