"use client";

import { useState } from "react";
import {
  membershipService,
  MembershipPlan,
} from "@/services/membership.service";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

interface MembershipPlanFormProps {
  initialData?: MembershipPlan;
  onSuccess?: () => void;
  onClose?: () => void;
}

export function MembershipPlanForm({
  initialData,
  onSuccess,
  onClose,
}: MembershipPlanFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    duration_days: initialData?.duration_days || 30,
    price: initialData?.price || 0,
    description: initialData?.description || "",
    features: initialData?.features || "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "duration_days" || name === "price"
          ? parseFloat(value) || 0
          : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);

      if (initialData) {
        await membershipService.updatePlan(initialData.id, formData);
        toast.success("Plan actualizado exitosamente");
      } else {
        await membershipService.createPlan(formData);
        toast.success("Plan creado exitosamente");
      }

      onSuccess?.();
      onClose?.();
    } catch (error) {
      toast.error("Error al guardar el plan");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Nombre del Plan *</Label>
          <Input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Ej: Plan Premium"
            disabled={loading}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="duration_days">Duración (días) *</Label>
            <Input
              id="duration_days"
              name="duration_days"
              type="number"
              min="1"
              value={formData.duration_days}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="price">Precio *</Label>
            <Input
              id="price"
              name="price"
              type="number"
              step="0.01"
              min="0"
              value={formData.price}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Descripción</Label>
          <Textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Descripción breve del plan"
            disabled={loading}
            rows={3}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="features">Características del Plan</Label>
          <Textarea
            id="features"
            name="features"
            value={formData.features}
            onChange={handleChange}
            placeholder="Una característica por línea:&#10;Acceso al gimnasio&#10;Uso de todas las máquinas&#10;Clases grupales ilimitadas"
            disabled={loading}
            rows={4}
          />
          <p className="text-xs text-muted-foreground">
            Escribe una característica por línea
          </p>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          disabled={loading}
        >
          Cancelar
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Guardando...
            </>
          ) : initialData ? (
            "Actualizar Plan"
          ) : (
            "Crear Plan"
          )}
        </Button>
      </div>
    </form>
  );
}
