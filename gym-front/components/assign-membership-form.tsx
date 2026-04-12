"use client";

import { useEffect, useState } from "react";
import {
  membershipService,
  MembershipPlan,
} from "@/services/membership.service";
import { clientService, Client } from "@/services/client.service";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { CalendarIcon, Loader2 } from "lucide-react";
import { format, addDays } from "date-fns";
import { es } from "date-fns/locale";
import { cn } from "@/lib/utils";

interface AssignMembershipFormProps {
  plans?: MembershipPlan[];
  onClose?: () => void;
  onSuccess?: () => void;
}

export function AssignMembershipForm({
  plans: initialPlans,
  onClose,
  onSuccess,
}: AssignMembershipFormProps) {
  const [loading, setLoading] = useState(false);
  const [clients, setClients] = useState<Client[]>([]);
  const [plans, setPlans] = useState<MembershipPlan[]>(initialPlans || []);
  const [clientId, setClientId] = useState<string>("");
  const [planId, setPlanId] = useState<string>("");
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [paymentMethod, setPaymentMethod] = useState<string>("cash");
  const [amountPaid, setAmountPaid] = useState<string>("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [clientsData, plansData] = await Promise.all([
        clientService.getAll(),
        !initialPlans ? membershipService.getAllPlans() : Promise.resolve([]),
      ]);
      setClients(clientsData);
      if (!initialPlans) setPlans(plansData);
    } catch (error) {
      toast.error("Error al cargar datos");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);

      const selectedPlan = plans.find((p) => p.id.toString() === planId);
      if (!selectedPlan) {
        toast.error("Plan no válido");
        return;
      }

      const endDate = addDays(startDate, selectedPlan.duration_days);

      await membershipService.createMembership({
        client_id: parseInt(clientId),
        plan_id: parseInt(planId),
        start_date: format(startDate, "yyyy-MM-dd"),
        end_date: format(endDate, "yyyy-MM-dd"),
        amount_paid: parseFloat(amountPaid) || selectedPlan.price,
        payment_method: paymentMethod,
      });

      toast.success("Membresía asignada exitosamente");
      onSuccess?.();
      onClose?.();
    } catch (error) {
      toast.error("Error al asignar membresía");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const selectedPlan = plans.find((p) => p.id.toString() === planId);
  const endDate =
    selectedPlan && startDate
      ? addDays(startDate, selectedPlan.duration_days)
      : null;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="client">Cliente *</Label>
          <Select
            value={clientId}
            onValueChange={setClientId}
            disabled={loading}
          >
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
          <Select value={planId} onValueChange={setPlanId} disabled={loading}>
            <SelectTrigger id="plan">
              <SelectValue placeholder="Selecciona un plan" />
            </SelectTrigger>
            <SelectContent>
              {plans.map((plan) => (
                <SelectItem key={plan.id} value={plan.id.toString()}>
                  {plan.name} - ${plan.price?.toFixed(2)}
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
                disabled={loading}
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !startDate && "text-muted-foreground",
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {startDate
                  ? format(startDate, "PPP", { locale: es })
                  : "Selecciona una fecha"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={startDate}
                onSelect={(date) => date && setStartDate(date)}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <Label htmlFor="payment">Método de Pago *</Label>
          <Select
            value={paymentMethod}
            onValueChange={setPaymentMethod}
            disabled={loading}
          >
            <SelectTrigger id="payment">
              <SelectValue placeholder="Selecciona método de pago" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="cash">Efectivo</SelectItem>
              <SelectItem value="card">Tarjeta</SelectItem>
              <SelectItem value="transfer">Transferencia</SelectItem>
              <SelectItem value="check">Cheque</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="amount">Monto Pagado *</Label>
          <Input
            id="amount"
            type="number"
            step="0.01"
            min="0"
            value={amountPaid}
            onChange={(e) => setAmountPaid(e.target.value)}
            placeholder={selectedPlan?.price?.toFixed(2) || "0.00"}
            disabled={loading}
            required
          />
        </div>

        {selectedPlan && startDate && endDate && (
          <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-2">
            <h4 className="font-semibold text-foreground">Resumen</h4>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Plan:</span>
              <span className="font-medium text-foreground">
                {selectedPlan.name}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Duración:</span>
              <span className="font-medium text-foreground">
                {selectedPlan.duration_days} días
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Desde:</span>
              <span className="font-medium text-foreground">
                {format(startDate, "dd/MM/yyyy")}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Hasta:</span>
              <span className="font-medium text-foreground">
                {format(endDate, "dd/MM/yyyy")}
              </span>
            </div>
            <div className="flex justify-between text-sm border-t pt-2 mt-2">
              <span className="text-muted-foreground">Monto:</span>
              <span className="font-semibold text-primary">
                ${(parseFloat(amountPaid) || selectedPlan.price).toFixed(2)}
              </span>
            </div>
          </div>
        )}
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
              Asignando...
            </>
          ) : (
            "Asignar Membresía"
          )}
        </Button>
      </div>
    </form>
  );
}
