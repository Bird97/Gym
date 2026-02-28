import { Suspense } from "react"
import AccesoContent from "./acceso-content"

export default function AccesoPage() {
  return (
    <Suspense fallback={null}>
      <AccesoContent />
    </Suspense>
  )
}
