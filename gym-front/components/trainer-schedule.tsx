"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Trash2 } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface TrainerScheduleProps {
  trainer: any
  onClose: () => void
}

const dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"]

const horasDisponibles = [
  "06:00",
  "07:00",
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
]

// Datos de ejemplo
const horarioInicial = {
  Lunes: [
    { inicio: "06:00", fin: "12:00" },
    { inicio: "15:00", fin: "20:00" },
  ],
  Martes: [
    { inicio: "06:00", fin: "12:00" },
    { inicio: "15:00", fin: "20:00" },
  ],
  Miércoles: [
    { inicio: "06:00", fin: "12:00" },
    { inicio: "15:00", fin: "20:00" },
  ],
  Jueves: [
    { inicio: "06:00", fin: "12:00" },
    { inicio: "15:00", fin: "20:00" },
  ],
  Viernes: [
    { inicio: "06:00", fin: "12:00" },
    { inicio: "15:00", fin: "20:00" },
  ],
  Sábado: [{ inicio: "08:00", fin: "14:00" }],
  Domingo: [],
}

export function TrainerSchedule({ trainer, onClose }: TrainerScheduleProps) {
  const [horario, setHorario] = useState<any>(horarioInicial)
  const [editingDay, setEditingDay] = useState<string | null>(null)

  const addHorario = (dia: string) => {
    setHorario({
      ...horario,
      [dia]: [...(horario[dia] || []), { inicio: "09:00", fin: "17:00" }],
    })
  }

  const removeHorario = (dia: string, index: number) => {
    setHorario({
      ...horario,
      [dia]: horario[dia].filter((_: any, i: number) => i !== index),
    })
  }

  const updateHorario = (dia: string, index: number, field: string, value: string) => {
    const newHorarios = [...horario[dia]]
    newHorarios[index] = { ...newHorarios[index], [field]: value }
    setHorario({ ...horario, [dia]: newHorarios })
  }

  return (
    <div className="space-y-6">
      <div className="rounded-lg border bg-card p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-foreground">{trainer.nombre}</h3>
            <p className="text-sm text-muted-foreground">{trainer.especialidad}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Tarifa por sesión</p>
            <p className="font-semibold text-foreground">
              {new Intl.NumberFormat("es-CO", {
                style: "currency",
                currency: "COP",
                minimumFractionDigits: 0,
              }).format(trainer.tarifaPorSesion)}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Horarios de Disponibilidad</h3>

        {dias.map((dia) => (
          <div key={dia} className="rounded-lg border bg-card p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-foreground">{dia}</h4>
              <Button type="button" size="sm" variant="outline" onClick={() => addHorario(dia)}>
                <Plus className="h-4 w-4 mr-1" />
                Agregar horario
              </Button>
            </div>

            {horario[dia]?.length > 0 ? (
              <div className="space-y-2">
                {horario[dia].map((slot: any, index: number) => (
                  <div key={index} className="flex items-center gap-2">
                    <Select value={slot.inicio} onValueChange={(value) => updateHorario(dia, index, "inicio", value)}>
                      <SelectTrigger className="w-[120px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {horasDisponibles.map((hora) => (
                          <SelectItem key={hora} value={hora}>
                            {hora}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <span className="text-muted-foreground">a</span>

                    <Select value={slot.fin} onValueChange={(value) => updateHorario(dia, index, "fin", value)}>
                      <SelectTrigger className="w-[120px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {horasDisponibles.map((hora) => (
                          <SelectItem key={hora} value={hora}>
                            {hora}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <Badge variant="secondary">{calcularHoras(slot.inicio, slot.fin)} horas</Badge>

                    <Button type="button" size="icon" variant="ghost" onClick={() => removeHorario(dia, index)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No hay horarios disponibles</p>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-end gap-2 pt-4 border-t">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button type="button">Guardar Horarios</Button>
      </div>
    </div>
  )
}

function calcularHoras(inicio: string, fin: string): number {
  const [horaInicio, minInicio] = inicio.split(":").map(Number)
  const [horaFin, minFin] = fin.split(":").map(Number)
  const totalMinInicio = horaInicio * 60 + minInicio
  const totalMinFin = horaFin * 60 + minFin
  return Math.round((totalMinFin - totalMinInicio) / 60)
}
