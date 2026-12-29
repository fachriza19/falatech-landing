import nodemailer from "nodemailer";
import { z } from "zod";
import type { Inquiry } from "./validation";
const config = z.object({
  CONTACT_EMAIL_FROM: z.email(),
  CONTACT_EMAIL_TO: z.email(),
  SMTP_HOST: z.hostname(),
  SMTP_USER: z.string().min(1),
  SMTP_PASSWORD: z.string().min(1),
  SMTP_PORT: z.coerce.number().int().min(1).max(65535),
  SMTP_SECURE: z.enum(["true", "false"]),
});
export function adapter() {
  if (process.env.NODE_ENV === "development")
    return {
      mode: "preview",
      send: async (data: Inquiry) => ({ preview: body(data) }),
    };
  const result = config.safeParse(process.env);
  if (
    !result.success ||
    process.env.NODE_ENV !== "production" ||
    process.env.DISABLE_SMTP === "true"
  )
    return null;
  const c = result.data;
  return {
    mode: "smtp",
    send: async (data: Inquiry) => {
      const client = nodemailer.createTransport({
        host: c.SMTP_HOST,
        port: c.SMTP_PORT,
        secure: c.SMTP_SECURE === "true",
        requireTLS: true,
        auth: { user: c.SMTP_USER, pass: c.SMTP_PASSWORD },
        connectionTimeout: 8000,
        socketTimeout: 15000,
        greetingTimeout: 8000,
        disableFileAccess: true,
        disableUrlAccess: true,
      });
      const info = await client.sendMail({
        from: c.CONTACT_EMAIL_FROM,
        to: c.CONTACT_EMAIL_TO,
        replyTo: data.email,
        subject: "FalaTech inquiry · " + data.product,
        text: body(data),
      });
      if (!info.accepted.length) throw Error("Delivery failed");
      return { sent: true };
    },
  };
}
function body(d: Inquiry) {
  return [d.name, d.company, d.email, d.product, d.inquiry, "", d.message].join(
    "\n",
  );
}
