import { z } from "zod";
import { inquiries, Locale, translator } from "./site";
import { products } from "./products";
export function schema(l: Locale) {
  const t = translator(l),
    invalid = t("Choose a listed option", "Pilih salah satu opsi");
  const single = (n: number) =>
    z
      .string()
      .trim()
      .min(
        n,
        t("Enter at least two characters", "Masukkan minimal dua karakter"),
      )
      .max(100, t("Maximum 100 characters", "Maksimal 100 karakter"))
      .regex(/^[^\r\n]*$/, t("Use one line", "Gunakan satu baris"));
  return z
    .object({
      name: single(2),
      company: single(0),
      email: z
        .email(
          t("Enter a valid email address", "Masukkan alamat email yang valid"),
        )
        .max(254, t("Email is too long", "Alamat email terlalu panjang")),
      product: z
        .string()
        .refine(
          (v) => v === "general" || products(l).some((p) => p.slug === v),
          invalid,
        ),
      inquiry: z
        .string()
        .refine((v) => Object.hasOwn(inquiries(l), v), invalid),
      message: z
        .string()
        .trim()
        .min(
          10,
          t("Enter at least 10 characters", "Masukkan minimal 10 karakter"),
        )
        .max(3000, t("Maximum 3,000 characters", "Maksimal 3.000 karakter")),
      consent: z
        .boolean()
        .refine(Boolean, t("Consent is required", "Persetujuan diperlukan")),
      website: z.string().max(0),
    })
    .strict();
}
export type Inquiry = z.infer<ReturnType<typeof schema>>;
