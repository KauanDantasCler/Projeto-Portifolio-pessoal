"use server";

import { Resend } from "resend";
import { z } from "zod";
import { headers } from "next/headers";
import { prisma } from "@/server/database/prisma";
import { checkContactRateLimit } from "@/server/security/contact-rate-limit";

const resend = new Resend(process.env.RESEND_API_KEY || "re_mock");
const contactEmail = process.env.CONTACT_EMAIL || "test@example.com";

const contactSchema = z.object({
  name: z.string().min(2, "Nome muito curto"),
  email: z.string().email("E-mail inválido"),
  subject: z.string().min(3, "Assunto muito curto"),
  message: z.string().min(10, "Mensagem muito curta"),
});

export async function sendContactEmail(formData: FormData) {
  try {
    const rateCheck = await checkContactRateLimit();
    if (!rateCheck.allowed) {
      return { success: false, error: rateCheck.error };
    }

    const rawData = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    const data = contactSchema.parse(rawData);

    const headersList = await headers();
    const forwarded = headersList.get("x-forwarded-for");
    const ip = forwarded?.split(",")[0]?.trim() || null;

    await prisma.contactMessage.create({
      data: {
        name: data.name,
        email: data.email,
        subject: data.subject,
        message: data.message,
        ipAddress: ip,
      },
    });

    if (process.env.RESEND_API_KEY) {
      await resend.emails.send({
        from: "Portfolio <onboarding@resend.dev>",
        to: [contactEmail],
        replyTo: data.email,
        subject: `[Portfolio] ${data.subject}`,
        text: `Nome: ${data.name}\nEmail: ${data.email}\n\nMensagem:\n${data.message}`,
      });
    } else {
      console.log("Mock Email Sent:", data);
    }

    return { success: true };
  } catch (error) {
    console.error("Error sending email:", error);
    if (error instanceof z.ZodError) {
      return { success: false, error: "Dados inválidos no formulário." };
    }
    return { success: false, error: "Erro ao enviar a mensagem. Tente novamente mais tarde." };
  }
}
