"use client";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import { schema, Inquiry } from "@/lib/validation";
import { products } from "@/lib/products";
import { Locale, translator, email, inquiries, navigation } from "@/lib/site";
export function Contact({ l }: { l: Locale }) {
  const t = translator(l),
    options = inquiries(l),
    [mode, set] = useState(""),
    [result, notify] = useState("");
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<Inquiry>({ resolver: zodResolver(schema(l)) });
  const list = products(l);
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const product = params.get("product"),
      kind = params.get("inquiry");
    if (product && products(l).some((p) => p.slug === product))
      setValue("product", product);
    if (kind && Object.hasOwn(inquiries(l), kind)) setValue("inquiry", kind);
    fetch("/api/contact")
      .then((r) => r.json())
      .then((d) => set(d.mode))
      .catch(() => set("off"));
  }, [l, setValue]);
  const off = t(
    "Delivery is unavailable. Please email us directly.",
    "Pengiriman belum tersedia. Silakan hubungi kami melalui email.",
  );
  async function submit(data: Inquiry) {
    notify("");
    if (mode === "off") {
      notify(off);
      return;
    }
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const response = await r.json();
      notify(
        r.ok && response.sent
          ? t(
              "Your message was accepted for delivery.",
              "Pesan diterima untuk dikirim.",
            )
          : response.preview
            ? t(
                "Local preview only. No email was sent.",
                "Hanya pratinjau lokal. Email tidak dikirim.",
              ) +
              "\n" +
              response.preview
            : r.status === 429
              ? t(
                  "Please wait a minute before trying again.",
                  "Tunggu satu menit sebelum mencoba lagi.",
                )
              : off,
      );
    } catch {
      notify(off);
    }
  }
  const props = (key: keyof Inquiry) => ({
    ...register(key),
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? key + "-error" : undefined,
  });
  const error = (key: keyof Inquiry) =>
    errors[key] && (
      <small role="alert" id={key + "-error"}>
        {errors[key]?.message}
      </small>
    );
  return (
    <section className="wrap space split contact">
      <div>
        <span className="label">{navigation(l).contact}</span>
        <h1>
          {t(
            "Let's build something useful.",
            "Mari buat sesuatu yang bermanfaat.",
          )}
        </h1>
        <a href={"mailto:" + email} className="more">
          {email}
        </a>
        <p role="status">
          {mode === "off"
            ? off
            : mode === "preview"
              ? t(
                  "Development preview. No email will be sent.",
                  "Pratinjau lokal. Email tidak akan dikirim.",
                )
              : ""}
        </p>
      </div>
      <form noValidate onSubmit={handleSubmit(submit, () => notify(""))}>
        <label>
          {t("Full name", "Nama lengkap")}
          <input autoComplete="name" {...props("name")} />
          {error("name")}
        </label>
        <label>
          {t("Business email", "Email bisnis")}
          <input type="email" autoComplete="email" {...props("email")} />
          {error("email")}
        </label>
        <label>
          {t("Company name (optional)", "Nama perusahaan (opsional)")}
          <input autoComplete="organization" {...props("company")} />
          {error("company")}
        </label>
        <label>
          {t("Product of interest", "Produk pilihan")}
          <select {...props("product")}>
            <option value="general">{options.general}</option>
            {list.map((p) => (
              <option key={p.id} value={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t("Inquiry type", "Jenis pertanyaan")}
          <select {...props("inquiry")}>
            {Object.entries(options).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t("Message", "Pesan")}
          <textarea rows={4} {...props("message")} />
          {error("message")}
        </label>
        <input
          hidden
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
        <div>
          <label className="consent">
            <input type="checkbox" {...props("consent")} />
            {t(
              "I consent to the use of my information to respond to this request.",
              "Saya setuju data saya digunakan untuk menjawab permintaan ini.",
            )}
          </label>
          {error("consent")}
          <a href={"/" + l + "/privacy"}>{navigation(l).privacy}</a>
        </div>
        <button className="btn fill" disabled={isSubmitting || !mode}>
          {isSubmitting
            ? t("Processing…", "Memproses…")
            : mode === "preview"
              ? t("Preview email", "Pratinjau email")
              : mode === "off"
                ? t("Check form", "Periksa formulir")
                : t("Send message", "Kirim pesan")}
          <ArrowRight />
        </button>
        <div className="whitespace-pre-wrap break-words" role="status">
          {result}
        </div>
      </form>
    </section>
  );
}
