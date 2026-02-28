"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { cn } from "@/lib/utils"

interface AssignMembershipFormProps {
  onClose: () => void
}

// Mock data
const clients = [
  { id: 1, name: "María González" },
  { id: 2, name: "Carlos Ruiz" },
  { id: 3, name: "Ana Martínez" },
  { id: 4, name: "Luis Torres" },
]

const plans = [
  { id: 1, name: "Diario", price: 150 },
  { id: 2, name: "Semanal", price: 800 },
  { id: 3, name: "Quincenal", price: 1400 },
  { id: 4, name: "Mensual", price: 2500 },
  { id: 5, name: "Anual", price: 24000 },
]

export function AssignMembershipForm({ onClose }: AssignMembershipFormProps) {
  const [clientId, setClientId] = useState<string>("")
  const [planId, setPlanId] = useState<string>("")
  const [startDate, setStartDate] = useState<Date>()
  const [paymentMethod, setPaymentMethod] = useState<string>("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Assign membership:", { clientId, planId, startDate, paymentMethod })
    onClose()
  }

  const selectedPlan = plans.find((p) => p.id.toString() === planId)

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="client">Cliente *</Label>
          <Select value={clientId} onValueChange={setClientId} required>
            <SelectTrigger id="client">
              <SelectValue placeholder="Selecciona un cliente" />
            </SelectTrigger>
            <SelectContent>
              {clients.map((client) => (
                <SelectItem key={client.id} value={client.id.toString()}>
                  {client.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="plan">Plan de Membresía *</Label>
          <Select value={planId} onValueChange={setPlanId} required>
            <SelectTrigger id="plan">
              <SelectValue placeholder="Selecciona un plan" />
            </SelectTrigger>
            <SelectContent>
              {plans.map((plan) => (
                <SelectItem key={plan.id} value={plan.id.toString()}>
                  {plan.name} - ${plan.price}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Fecha de Inicio *</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn("w-full justify-start text-left font-normal", !startDate && "text-muted-foreground")}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {startDate ? format(startDate, "PPP", { locale: es }) : "Selecciona una fecha"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar mode="single" selected={startDate} onSelect={setStartDate} initialFocus />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <Label htmlFor="payment">Método de Pago *</Label>
          <Select value={paymentMethod} onValueChange={setPaymentMethod} required>
            <SelectTrigger id="payment">
              <SelectValue placeholder="Selecciona método de pago" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="cash">Efectivo</SelectItem>
              <SelectItem value="card">Tarjeta</SelectItem>
              <SelectItem value="transfer">Transferencia</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {selectedPlan && (
          <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-2">
            <h4 className="font-semibold text-foreground">Resumen</h4>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Plan:</span>
              <span className="font-medium text-foreground">{selectedPlan.name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Monto:</span>
              <span className="font-semibold text-primary">${selectedPlan.price}</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
          Asignar Membresía
        </Button>
      </div>
    </form>
  )
}
