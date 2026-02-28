import { Suspense } from "react"
import MaquinasContent from "./maquinas-content"

export default function MaquinasPage() {
  return (
    <Suspense fallback={null}>
      <MaquinasContent />
    </Suspense>
  )
}
