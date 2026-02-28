import { Suspense } from "react"
import InventarioContent from "./inventario-content"

export default function InventarioPage() {
  return (
    <Suspense fallback={null}>
      <InventarioContent />
    </Suspense>
  )
}
