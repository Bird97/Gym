"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { X } from "lucide-react"
import { trainerService, type Trainer } from "@/services/trainer.service"
import { toast } from "sonner"

interface TrainerFormProps {
  trainer?: Trainer | null
  onClose: () => void
}

export function TrainerForm({ trainer, onClose }: TrainerFormProps) {
  const [certificaciones, setCertificaciones] = useState<string[]>(
    trainer?.certifications ? trainer.certifications.split(',').map(c => c.trim()) : []
  )
  const [newCert, setNewCert] = useState("")
  const [loading, setLoading] = useState(false)

  const addCertificacion = () => {
    if (newCert.trim()) {
      setCertificaciones([...certificaciones, newCert.trim()])
      setNewCert("")
    }
  }

  const removeCertificacion = (index: number) => {
    setCertificaciones(certificaciones.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    try {
      const formData = new FormData(e.currentTarget)
      const data = {
        name: formData.get('nombre') as string,
        specialty: formData.get('especialidad') as string,
        email: formData.get('email') as string,
        phone: formData.get('telefono') as string,
        session_rate: Number(formData.get('tarifaSesion')),
        monthly_rate: Number(formData.get('tarifaMes')),
        certifications: certificaciones.join(', '),
        status: 'active' as const,
      }

      if (trainer?.id) {
        await trainerService.update(trainer.id, data)
        toast.success('Entrenador actualizado exitosamente')
      } else {
        await trainerService.create(data)
        toast.success('Entrenador creado exitosamente')
      }

      onClose()
    } catch (error) {
      toast.error('Error al guardar entrenador')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      {/* Información Personal */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Información Personal</h3>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="nombre">Nombre completo</Label>
            <Input id="nombre" name="nombre" placeholder="Ej: Carlos Rodríguez" defaultValue={trainer?.name} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="especialidad">Especialidad</Label>
            <Select name="especialidad" defaultValue={trainer?.specialty}>
              <SelectTrigger>
                <SelectValue placeholder="Selecciona especialidad" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Musculación y Fuerza">Musculación y Fuerza</SelectItem>
                <SelectItem value="Yoga y Flexibilidad">Yoga y Flexibilidad</SelectItem>
                <SelectItem value="CrossFit y HIIT">CrossFit y HIIT</SelectItem>
                <SelectItem value="Funcional y Rehabilitación">Funcional y Rehabilitación</SelectItem>
                <SelectItem value="Pilates">Pilates</SelectItem>
                <SelectItem value="Spinning">Spinning</SelectItem>
                <SelectItem value="Boxeo">Boxeo</SelectItem>
                <SelectItem value="Natación">Natación</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" placeholder="correo@ejemplo.com" defaultValue={trainer?.email} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="telefono">Teléfono</Label>
            <Input id="telefono" name="telefono" placeholder="+57 312 456 7890" defaultValue={trainer?.phone} />
          </div>
        </div>
      </div>

      {/* Tarifas */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Tarifas</h3>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="tarifaSesion">Tarifa por sesión (COP)</Label>
            <Input id="tarifaSesion" name="tarifaSesion" type="number" placeholder="50000" defaultValue={trainer?.session_rate} />
            <p className="text-xs text-muted-foreground">Costo de una sesión individual de entrenamiento</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="tarifaMes">Plan mensual (COP)</Label>
            <Input id="tarifaMes" name="tarifaMes" type="number" placeholder="180000" defaultValue={trainer?.monthly_rate} />
            <p className="text-xs text-muted-foreground">Costo del plan mensual (múltiples sesiones)</p>
          </div>
        </div>
      </div>

      {/* Certificaciones */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Certificaciones</h3>

        <div className="flex gap-2">
          <Input
            placeholder="Ej: Personal Trainer ISSA"
            value={newCert}
            onChange={(e) => setNewCert(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addCertificacion())}
          />
          <Button type="button" onClick={addCertificacion}>
            Agregar
          </Button>
        </div>

        {certificaciones.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {certificaciones.map((cert, index) => (
              <Badge key={index} variant="secondary" className="gap-1">
                {cert}
                <button
                  type="button"
                  onClick={() => removeCertificacion(index)}
                  className="ml-1 hover:text-destructive"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Notas adicionales */}
      <div className="space-y-2">
        <Label htmlFor="notas">Notas adicionales</Label>
        <Textarea id="notas" placeholder="Información adicional sobre el entrenador..." rows={3} />
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
          Cancelar
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? "Guardando..." : (trainer ? "Guardar Cambios" : "Crear Entrenador")}
        </Button>
      </div>
    </form>
  )
}
