"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

interface MembershipPlanFormProps {
  plan?: any
  onClose: () => void
}

export function MembershipPlanForm({ plan, onClose }: MembershipPlanFormProps) {
  const [formData, setFormData] = useState({
    name: plan?.name || "",
    description: plan?.description || "",
    price: plan?.price || "",
    duration: plan?.duration || "",
    unit: plan?.unit || "días",
    type: plan?.type || "custom",
    features: plan?.features?.join("\n") || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Plan data:", {
      ...formData,
      features: formData.features.split("\n").filter((f) => f.trim()),
    })
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Nombre del Plan *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Ej: Plan Premium, Plan Estudiante"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Descripción</Label>
          <Input
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Descripción breve del plan"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="price">Precio *</Label>
            <Input
              id="price"
              type="number"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              placeholder="2500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="duration">Duración *</Label>
            <div className="flex gap-2">
              <Input
                id="duration"
                type="number"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                placeholder="30"
                required
                className="flex-1"
              />
              <select
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                className="rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="día">Día</option>
                <option value="días">Días</option>
                <option value="semana">Semana</option>
                <option value="semanas">Semanas</option>
                <option value="mes">Mes</option>
                <option value="meses">Meses</option>
                <option value="año">Año</option>
              </select>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Label>Tipo de Plan</Label>
          <RadioGroup value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="standard" id="standard" />
              <Label htmlFor="standard" className="font-normal cursor-pointer">
                Estándar - Plan predefinido del gimnasio
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="custom" id="custom" />
              <Label htmlFor="custom" className="font-normal cursor-pointer">
                Personalizado - Plan especial o promocional
              </Label>
            </div>
          </RadioGroup>
        </div>

        <div className="space-y-2">
          <Label htmlFor="features">Características del Plan</Label>
          <Textarea
            id="features"
            value={formData.features}
            onChange={(e) => setFormData({ ...formData, features: e.target.value })}
            placeholder="Una característica por línea:&#10;Acceso al gimnasio&#10;Uso de todas las máquinas&#10;Casillero incluido&#10;Clases grupales ilimitadas"
            className="min-h-32 font-mono text-sm"
          />
          <p className="text-xs text-muted-foreground">Escribe una característica por línea</p>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
          {plan ? "Actualizar Plan" : "Crear Plan"}
        </Button>
      </div>
    </form>
  )
}
