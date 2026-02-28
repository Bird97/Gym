"use client"

import { useState, useEffect } from "react"
import { SidebarNav } from "@/components/sidebar-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, Edit, Trash2, MoreVertical, AlertTriangle, Package } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { InventoryItemForm } from "@/components/inventory-item-form"
import { inventoryService, type InventoryItem } from "@/services/inventory.service"
import { toast } from "sonner"
import { Spinner } from "@/components/ui/spinner"

export default function InventarioContent() {
  const [items, setItems] = useState<InventoryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null)

  useEffect(() => {
    loadInventory()
  }, [])

  const loadInventory = async () => {
    try {
      setLoading(true)
      const data = await inventoryService.getAll()
      setItems(data)
    } catch (error) {
      toast.error('Error al cargar inventario')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddItem = () => {
    setSelectedItem(null)
    setIsDialogOpen(true)
  }

  const handleEditItem = (item: InventoryItem) => {
    setSelectedItem(item)
    setIsDialogOpen(true)
  }

  const handleDeleteItem = async (id: number) => {
    if (!confirm('¿Estás seguro de eliminar este item?')) return

    try {
      await inventoryService.delete(id)
      toast.success('Item eliminado exitosamente')
      loadInventory()
    } catch (error) {
      toast.error('Error al eliminar item')
      console.error(error)
    }
  }

  const handleSaveItem = () => {
    setIsDialogOpen(false)
    setSelectedItem(null)
    loadInventory()
  }

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const lowStockItems = items.filter(item => item.quantity <= item.min_stock)
  const totalValue = items.reduce((sum, item) => sum + (item.quantity * item.price), 0)

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Spinner />
      </div>
    )
  }
  {
    id: 1,
    name: "Toallas de Gimnasio",
    category: "Textiles",
    quantity: 45,
    minStock: 30,
    unitPrice: 120,
    supplier: "TextilPro",
    lastRestocked: "2024-01-05",
  },
  {
    id: 2,
    name: "Desinfectante Multiusos",
    category: "Limpieza",
    quantity: 8,
    minStock: 10,
    unitPrice: 85,
    supplier: "CleanSupply",
    lastRestocked: "2024-01-02",
  },
  {
    id: 3,
    name: "Bandas Elásticas (Set)",
    category: "Accesorios",
    quantity: 15,
    minStock: 10,
    unitPrice: 450,
    supplier: "FitEquip",
    lastRestocked: "2023-12-28",
  },
  {
    id: 4,
    name: "Botellas de Agua (500ml)",
    category: "Consumibles",
    quantity: 120,
    minStock: 50,
    unitPrice: 25,
    supplier: "HidrataMX",
    lastRestocked: "2024-01-06",
  },
  {
    id: 5,
    name: "Guantes de Entrenamiento",
    category: "Accesorios",
    quantity: 22,
    minStock: 15,
    unitPrice: 350,
    supplier: "FitEquip",
    lastRestocked: "2024-01-01",
  },
  {
    id: 6,
    name: "Lubricante para Máquinas",
    category: "Mantenimiento",
    quantity: 3,
    minStock: 5,
    unitPrice: 280,
    supplier: "MaquinasGym",
    lastRestocked: "2023-12-20",
  },
  {
    id: 7,
    name: "Candados para Casilleros",
    category: "Accesorios",
    quantity: 35,
    minStock: 20,
    unitPrice: 95,
    supplier: "SeguroLock",
    lastRestocked: "2024-01-03",
  },
  {
    id: 8,
    name: "Papel Higiénico (Paquete 12)",
    category: "Sanitarios",
    quantity: 18,
    minStock: 15,
    unitPrice: 180,
    supplier: "SanitariosPro",
    lastRestocked: "2024-01-07",
  },
]

export default function InventarioContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<any>(null)

  const lowStockItems = inventoryItems.filter((item) => item.quantity <= item.minStock)
  const totalValue = inventoryItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0)

  const handleAddItem = () => {
    setSelectedItem(null)
    setIsDialogOpen(true)
  }

  const handleEditItem = (item: any) => {
    setSelectedItem(item)
    setIsDialogOpen(true)
  }

  return (
    <div className="flex h-screen">
      <SidebarNav />

      <main className="flex-1 overflow-y-auto">
        <div className="border-b bg-card">
          <div className="flex h-16 items-center justify-between px-8">
            <h1 className="text-2xl font-semibold text-foreground">Gestión de Inventario</h1>
            <Button onClick={handleAddItem} className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Plus className="mr-2 h-4 w-4" />
              Agregar Artículo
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
                    <div className="text-2xl font-bold text-foreground">{inventoryItems.length}</div>
                    <p className="text-sm text-muted-foreground">Artículos Totales</p>
                  </div>
                  <Package className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-destructive">{lowStockItems.length}</div>
                    <p className="text-sm text-muted-foreground">Stock Bajo</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-destructive" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div>
                  <div className="text-2xl font-bold text-foreground">${totalValue.toLocaleString()}</div>
                  <p className="text-sm text-muted-foreground">Valor Total</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div>
                  <div className="text-2xl font-bold text-secondary">
                    {new Set(inventoryItems.map((i) => i.category)).size}
                  </div>
                  <p className="text-sm text-muted-foreground">Categorías</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Low Stock Alert */}
          {lowStockItems.length > 0 && (
            <Card className="border-destructive/50 bg-destructive/5">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                  <CardTitle className="text-destructive">Alertas de Stock Bajo</CardTitle>
                </div>
                <CardDescription>Estos artículos necesitan ser reabastecidos pronto</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {lowStockItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-background border border-border"
                    >
                      <div>
                        <p className="font-medium text-foreground">{item.name}</p>
                        <p className="text-sm text-muted-foreground">{item.category}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-destructive">
                          {item.quantity} / {item.minStock}
                        </p>
                        <p className="text-xs text-muted-foreground">En stock / Mínimo</p>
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
                  placeholder="Buscar artículos por nombre, categoría o proveedor..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </CardContent>
          </Card>

          {/* Inventory Table */}
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Inventario Completo</CardTitle>
              <CardDescription>Lista de todos los artículos en stock</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border border-border overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50 border-b border-border">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Artículo</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Categoría</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Stock</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Precio Unitario</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Valor Total</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Proveedor</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Última Compra</th>
                      <th className="px-4 py-3 text-right text-sm font-medium text-foreground">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {inventoryItems.map((item) => {
                      const isLowStock = item.quantity <= item.minStock
                      return (
                        <tr key={item.id} className="hover:bg-muted/30">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <p className="font-medium text-foreground">{item.name}</p>
                              {isLowStock && <AlertTriangle className="h-4 w-4 text-destructive" />}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <Badge variant="outline">{item.category}</Badge>
                          </td>
                          <td className="px-4 py-3">
                            <div>
                              <p className={`font-semibold ${isLowStock ? "text-destructive" : "text-foreground"}`}>
                                {item.quantity}
                              </p>
                              <p className="text-xs text-muted-foreground">Min: {item.minStock}</p>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-foreground">${item.unitPrice}</td>
                          <td className="px-4 py-3 font-semibold text-primary">
                            ${(item.quantity * item.unitPrice).toLocaleString()}
                          </td>
                          <td className="px-4 py-3 text-sm text-foreground">{item.supplier}</td>
                          <td className="px-4 py-3 text-sm text-muted-foreground">
                            {new Date(item.lastRestocked).toLocaleDateString("es-MX")}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleEditItem(item)}>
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

      {/* Add/Edit Item Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedItem ? "Editar Artículo" : "Nuevo Artículo"}</DialogTitle>
            <DialogDescription>
              {selectedItem ? "Actualiza la información del artículo" : "Agrega un nuevo artículo al inventario"}
            </DialogDescription>
          </DialogHeader>
          <InventoryItemForm item={selectedItem} onClose={() => setIsDialogOpen(false)} />
        </DialogContent>
      </Dialog>
    </div>
  )
}
