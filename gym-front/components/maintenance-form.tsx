"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"

interface MaintenanceFormProps {
  machine?: any
  onClose: () => void
}

export function MaintenanceForm({ machine, onClose }: MaintenanceFormProps) {
  const [maintenanceDate, setMaintenanceDate] = useState<Date>()
  const [cost, setCost] = useState(machine?.maintenanceCost || "")
  const [notes, setNotes] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Maintenance data:", {
      machineId: machine?.id,
      date: maintenanceDate,
      cost,
      notes,
    })
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="rounded-lg border border-border bg-muted/30 p-4">
        <p className="text-sm font-medium text-foreground">{machine?.name}</p>
        <p className="text-sm text-muted-foreground">{machine?.location}</p>
      </div>

      <div className="space-y-2">
        <Label>Fecha de Mantenimiento *</Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn("w-full justify-start text-left font-normal", !maintenanceDate && "text-muted-foreground")}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {maintenanceDate ? format(maintenanceDate, "PPP", { locale: es }) : "Selecciona una fecha"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar mode="single" selected={maintenanceDate} onSelect={setMaintenanceDate} initialFocus />
          </PopoverContent>
        </Popover>
      </div>

      <div className="space-y-2">
        <Label htmlFor="cost">Costo del Mantenimiento *</Label>
        <Input id="cost" type="number" value={cost} onChange={(e) => setCost(e.target.value)} required />
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Descripción del Trabajo Realizado *</Label>
        <Textarea
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Describe el mantenimiento realizado..."
          className="min-h-24"
          required
        />
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
          Registrar Mantenimiento
        </Button>
      </div>
    </form>
  )
}
