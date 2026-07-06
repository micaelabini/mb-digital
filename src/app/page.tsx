import { Hero } from "@/sections/Hero"
import { Problema } from "@/sections/Problema"
import { Solucion } from "@/sections/Solucion"
import { Servicios } from "@/sections/Servicios"
import { ProyectosDestacados } from "@/sections/ProyectosDestacados"
import { ComoTrabajo } from "@/sections/ComoTrabajo"
import { SobreMi } from "@/sections/SobreMi"
import { Contacto } from "@/sections/Contacto"

export default function Home() {
  return (
    <>
      <Hero />
      <Problema />
      <Solucion />
      <Servicios />
      <ProyectosDestacados />
      <ComoTrabajo />
      <SobreMi />
      <Contacto />
    </>
  )
}
