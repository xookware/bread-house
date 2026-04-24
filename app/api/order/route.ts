import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const RECEIVER_EMAIL = "xookware@gmail.com";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      orderSelection,
      quantity,
      orderDate,
      deliveryDate,
      fullName,
      phone,
      email,
      shippingAddress,
    } = body ?? {};

    if (
      !orderSelection ||
      !quantity ||
      !orderDate ||
      !deliveryDate ||
      !fullName ||
      !phone ||
      !email ||
      !shippingAddress
    ) {
      return NextResponse.json(
        { error: "Faltan campos obligatorios." },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_APP_PASSWORD,
      },
    });

    const mailOptions = {
      from: `"BREAD HOUSE Web" <${process.env.EMAIL_USER}>`,
      to: RECEIVER_EMAIL,
      replyTo: email,
      subject: `Nuevo pedido - BREAD HOUSE - ${fullName}`,
      text: `
Nueva solicitud de pedido

Pedido / Seleccion:
${orderSelection}

Cantidad:
${quantity}

Fecha de pedido:
${orderDate}

Fecha de entrega:
${deliveryDate}

Nombre y Apellidos:
${fullName}

Telefono:
${phone}

Correo del cliente:
${email}

Direccion de Envio:
${shippingAddress}

Nota:
No se solicitan pagos en esta web.
La entrega y la forma de pago se coordinan posteriormente.
      `.trim(),
      html: `
        <div style="font-family: Arial, Helvetica, sans-serif; color: #222; line-height: 1.6;">
          <h2>Nuevo pedido - BREAD HOUSE</h2>
          <p><strong>Pedido / Seleccion:</strong><br/>${escapeHtml(orderSelection)}</p>
          <p><strong>Cantidad:</strong><br/>${escapeHtml(quantity)}</p>
          <p><strong>Fecha de pedido:</strong><br/>${escapeHtml(orderDate)}</p>
          <p><strong>Fecha de entrega:</strong><br/>${escapeHtml(deliveryDate)}</p>
          <p><strong>Nombre y Apellidos:</strong><br/>${escapeHtml(fullName)}</p>
          <p><strong>Telefono:</strong><br/>${escapeHtml(phone)}</p>
          <p><strong>Correo del cliente:</strong><br/>${escapeHtml(email)}</p>
          <p><strong>Direccion de Envio:</strong><br/>${escapeHtml(shippingAddress)}</p>
          <hr />
          <p><em>No se solicitan pagos en esta web. La entrega y la forma de pago se coordinan posteriormente.</em></p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("ORDER_EMAIL_ERROR", error);
    return NextResponse.json(
      { error: "No se pudo enviar la solicitud por correo." },
      { status: 500 }
    );
  }
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}