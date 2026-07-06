import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, company, message } = body

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Nombre, email y mensaje son requeridos" },
        { status: 400 }
      )
    }

    // TODO: Conectar con servicio de email (Resend, SendGrid, etc.)
    // Ejemplo con Resend:
    // const resend = new Resend(process.env.RESEND_API_KEY)
    // await resend.emails.send({
    //   from: "MB Digital <onboarding@resend.dev>",
    //   to: "tu@email.com",
    //   subject: `Nuevo contacto de ${name}`,
    //   text: `Nombre: ${name}\nEmail: ${email}\nEmpresa: ${company || "—"}\nMensaje: ${message}`,
    // })

    console.log("Nuevo contacto:", { name, email, company, message })

    return NextResponse.json(
      { message: "Mensaje recibido correctamente" },
      { status: 200 }
    )
  } catch {
    return NextResponse.json(
      { error: "Error al procesar el mensaje" },
      { status: 500 }
    )
  }
}
