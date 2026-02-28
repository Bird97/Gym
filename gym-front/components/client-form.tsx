"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"

interface ClientFormProps {
  client?: any
  onClose: () => void
}

export function ClientForm({ client, onClose }: ClientFormProps) {
  const [formData, setFormData] = useState({
    // Datos personales
    firstName: client?.firstName || "",
    lastName: client?.lastName || "",
    dateOfBirth: client?.dateOfBirth || "",
    gender: client?.gender || "",
    address: client?.address || "",
    city: client?.city || "",
    state: client?.state || "",
    zipCode: client?.zipCode || "",

    // Datos de contacto
    email: client?.email || "",
    phone: client?.phone || "",
    emergencyContact: client?.emergencyContact || "",
    emergencyPhone: client?.emergencyPhone || "",

    // Información de salud
    hasHealthIssues: client?.hasHealthIssues || false,
    healthConditions: client?.healthConditions || "",
    hasAccidents: client?.hasAccidents || false,
    accidentDetails: client?.accidentDetails || "",
    hasSuffering: client?.hasSuffering || false,
    sufferingDetails: client?.sufferingDetails || "",
    hasAllergies: client?.hasAllergies || false,
    allergyDetails: client?.allergyDetails || "",
    medications: client?.medications || "",
    doctorNotes: client?.doctorNotes || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would handle the form submission
    console.log("Form data:", formData)
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Personal Information */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Información Personal</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="firstName">Nombre(s) *</Label>
            <Input
              id="firstName"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName">Apellidos *</Label>
            <Input
              id="lastName"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="dateOfBirth">Fecha de Nacimiento *</Label>
            <Input
              id="dateOfBirth"
              type="date"
              value={formData.dateOfBirth}
              onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="gender">Género</Label>
            <Input
              id="gender"
              value={formData.gender}
              onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="address">Dirección</Label>
          <Input
            id="address"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="city">Ciudad</Label>
            <Input
              id="city"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="state">Estado</Label>
            <Input
              id="state"
              value={formData.state}
              onChange={(e) => setFormData({ ...formData, state: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="zipCode">Código Postal</Label>
            <Input
              id="zipCode"
              value={formData.zipCode}
              onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
            />
          </div>
        </div>
      </div>

      <Separator />

      {/* Contact Information */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Información de Contacto</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Teléfono *</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="emergencyContact">Contacto de Emergencia</Label>
            <Input
              id="emergencyContact"
              value={formData.emergencyContact}
              onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="emergencyPhone">Teléfono de Emergencia</Label>
            <Input
              id="emergencyPhone"
              type="tel"
              value={formData.emergencyPhone}
              onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
            />
          </div>
        </div>
      </div>

      <Separator />

      {/* Health Information */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-semibold text-foreground">Información de Salud</h3>
          <AlertCircle className="h-5 w-5 text-muted-foreground" />
        </div>

        <Alert>
          <AlertDescription className="text-sm">
            Esta información es confidencial y se utiliza únicamente para garantizar la seguridad del cliente durante su
            entrenamiento.
          </AlertDescription>
        </Alert>

        {/* Health Conditions */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="hasHealthIssues"
              checked={formData.hasHealthIssues}
              onCheckedChange={(checked) => setFormData({ ...formData, hasHealthIssues: checked as boolean })}
            />
            <Label htmlFor="hasHealthIssues" className="cursor-pointer">
              ¿Tiene alguna condición médica relevante?
            </Label>
          </div>

          {formData.hasHealthIssues && (
            <Textarea
              placeholder="Describa las condiciones médicas (diabetes, hipertensión, problemas cardíacos, etc.)"
              value={formData.healthConditions}
              onChange={(e) => setFormData({ ...formData, healthConditions: e.target.value })}
              className="min-h-20"
            />
          )}
        </div>

        {/* Previous Accidents */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="hasAccidents"
              checked={formData.hasAccidents}
              onCheckedChange={(checked) => setFormData({ ...formData, hasAccidents: checked as boolean })}
            />
            <Label htmlFor="hasAccidents" className="cursor-pointer">
              ¿Ha tenido accidentes previos que afecten su movilidad?
            </Label>
          </div>

          {formData.hasAccidents && (
            <Textarea
              placeholder="Describa los accidentes y cómo afectan su capacidad física actual"
              value={formData.accidentDetails}
              onChange={(e) => setFormData({ ...formData, accidentDetails: e.target.value })}
              className="min-h-20"
            />
          )}
        </div>

        {/* Current Suffering/Pain */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="hasSuffering"
              checked={formData.hasSuffering}
              onCheckedChange={(checked) => setFormData({ ...formData, hasSuffering: checked as boolean })}
            />
            <Label htmlFor="hasSuffering" className="cursor-pointer">
              ¿Sufre de dolores crónicos o lesiones actuales?
            </Label>
          </div>

          {formData.hasSuffering && (
            <Textarea
              placeholder="Describa los dolores o lesiones (espalda, rodillas, hombros, etc.)"
              value={formData.sufferingDetails}
              onChange={(e) => setFormData({ ...formData, sufferingDetails: e.target.value })}
              className="min-h-20"
            />
          )}
        </div>

        {/* Allergies */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="hasAllergies"
              checked={formData.hasAllergies}
              onCheckedChange={(checked) => setFormData({ ...formData, hasAllergies: checked as boolean })}
            />
            <Label htmlFor="hasAllergies" className="cursor-pointer">
              ¿Tiene alergias?
            </Label>
          </div>

          {formData.hasAllergies && (
            <Textarea
              placeholder="Describa las alergias (medicamentos, alimentos, látex, etc.)"
              value={formData.allergyDetails}
              onChange={(e) => setFormData({ ...formData, allergyDetails: e.target.value })}
              className="min-h-20"
            />
          )}
        </div>

        {/* Medications */}
        <div className="space-y-2">
          <Label htmlFor="medications">Medicamentos Actuales</Label>
          <Textarea
            id="medications"
            placeholder="Liste los medicamentos que toma actualmente y su dosis"
            value={formData.medications}
            onChange={(e) => setFormData({ ...formData, medications: e.target.value })}
            className="min-h-20"
          />
        </div>

        {/* Doctor Notes */}
        <div className="space-y-2">
          <Label htmlFor="doctorNotes">Notas Médicas Adicionales</Label>
          <Textarea
            id="doctorNotes"
            placeholder="Cualquier otra información relevante sobre su salud"
            value={formData.doctorNotes}
            onChange={(e) => setFormData({ ...formData, doctorNotes: e.target.value })}
            className="min-h-20"
          />
        </div>
      </div>

      <Separator />

      {/* Form Actions */}
      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
          {client ? "Actualizar Cliente" : "Guardar Cliente"}
        </Button>
      </div>
    </form>
  )
}
