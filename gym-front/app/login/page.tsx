import { LoginForm } from "@/components/login-form"
import { Dumbbell } from "lucide-react"

export default function LoginPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary via-primary/90 to-primary/80 p-12 flex-col justify-between relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>

        {/* Content */}
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Dumbbell className="h-7 w-7 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">GymAdmin</span>
          </div>
        </div>

        <div className="relative z-10 space-y-6">
          <h1 className="text-4xl font-bold text-white leading-tight">
            Gestiona tu gimnasio
            <br />
            de forma profesional
          </h1>
          <p className="text-lg text-white/90 leading-relaxed max-w-md">
            Control completo de clientes, membresías, finanzas, inventario y accesos en una sola plataforma moderna y
            fácil de usar.
          </p>

          <div className="space-y-3 pt-4">
            {[
              { label: "Gestión de clientes y membresías", icon: "✓" },
              { label: "Control financiero en tiempo real", icon: "✓" },
              { label: "Seguimiento de inventario y mantenimiento", icon: "✓" },
              { label: "Registro de entradas y salidas", icon: "✓" },
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="h-6 w-6 rounded-full bg-secondary/20 backdrop-blur-sm flex items-center justify-center text-secondary font-semibold">
                  {feature.icon}
                </div>
                <span className="text-white/90">{feature.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-white/60 text-sm">© 2026 GymAdmin. Todos los derechos reservados.</div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Dumbbell className="h-7 w-7 text-primary" />
            </div>
            <span className="text-2xl font-bold text-foreground">GymAdmin</span>
          </div>

          <div className="space-y-6">
            <div className="space-y-2 text-center lg:text-left">
              <h2 className="text-3xl font-bold text-foreground">Bienvenido</h2>
              <p className="text-muted-foreground">Ingresa tus credenciales para acceder al sistema</p>
            </div>

            <LoginForm />

            <div className="text-center text-sm text-muted-foreground">
              ¿Olvidaste tu contraseña?{" "}
              <button className="text-primary hover:underline font-medium">Recuperar acceso</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
