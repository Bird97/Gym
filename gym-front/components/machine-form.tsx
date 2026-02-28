"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"

interface MachineFormProps {
  machine?: any
  onClose: () => void
}

export function MachineForm({ machine, onClose }: MachineFormProps) {
  const [formData, setFormData] = useState({
    name: machine?.name || "",
    brand: machine?.brand || "",
    model: machine?.model || "",
    location: machine?.location || "",
    purchaseDate: machine?.purchaseDate || "",
    purchasePrice: machine?.purchasePrice || "",
    status: machine?.status || "Operativa",
    maintenanceInterval: machine?.maintenanceInterval || "",
    maintenanceCost: machine?.maintenanceCost || "",
    notes: machine?.notes || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Machine data:", formData)
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Información Básica</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Nombre de la Máquina *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Ej: Cinta de Correr #1"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Ubicación *</Label>
            <Input
              id="location"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="Ej: Área Cardio - Zona A"
              required
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="brand">Marca</Label>
            <Input
              id="brand"
              value={formData.brand}
              onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="model">Modelo</Label>
            <Input
              id="model"
              value={formData.model}
              onChange={(e) => setFormData({ ...formData, model: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">Estado *</Label>
          <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
            <SelectTrigger id="status">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Operativa">Operativa</SelectItem>
              <SelectItem value="Mantenimiento">En Mantenimiento</SelectItem>
              <SelectItem value="Fuera de Servicio">Fuera de Servicio</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Información de Compra</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="purchaseDate">Fecha de Compra</Label>
            <Input
              id="purchaseDate"
              type="date"
              value={formData.purchaseDate}
              onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="purchasePrice">Precio de Compra</Label>
            <Input
              id="purchasePrice"
              type="number"
              value={formData.purchasePrice}
              onChange={(e) => setFormData({ ...formData, purchasePrice: e.target.value })}
            />
          </div>
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Configuración de Mantenimiento</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="maintenanceInterval">Intervalo de Mantenimiento (días) *</Label>
            <Input
              id="maintenanceInterval"
              type="number"
              value={formData.maintenanceInterval}
              onChange={(e) => setFormData({ ...formData, maintenanceInterval: e.target.value })}
              placeholder="90"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="maintenanceCost">Costo de Mantenimiento *</Label>
            <Input
              id="maintenanceCost"
              type="number"
              value={formData.maintenanceCost}
              onChange={(e) => setFormData({ ...formData, maintenanceCost: e.target.value })}
              placeholder="1500"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="notes">Notas Adicionales</Label>
          <Textarea
            id="notes"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            placeholder="Información adicional sobre la máquina..."
            className="min-h-20"
          />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
          {machine ? "Actualizar Máquina" : "Guardar Máquina"}
        </Button>
      </div>
    </form>
  )
}
