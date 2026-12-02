"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { quoteRequestWhatsAppUrl, type QuoteRequest } from "@/lib/site";

const limits = {
  name: 80,
  company: 120,
  phone: 30,
  email: 120,
  product: 160,
  message: 500,
} as const;

const empty: QuoteRequest = {
  name: "",
  company: "",
  phone: "",
  email: "",
  product: "",
  message: "",
};

type Field = keyof QuoteRequest;

const labels: Record<Field, string> = {
  name: "Nom",
  company: "Société",
  phone: "Téléphone",
  email: "E-mail",
  product: "Produit",
  message: "Message",
};

function validate(values: QuoteRequest): Partial<Record<Field, string>> {
  const errors: Partial<Record<Field, string>> = {};
  if (!values.name.trim()) errors.name = "Indiquez votre nom.";
  else if (values.name.trim().length > limits.name) errors.name = "Le nom est trop long.";
  if (!values.company.trim()) errors.company = "Indiquez votre société.";
  else if (values.company.trim().length > limits.company) errors.company = "Le nom de société est trop long.";
  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 8) errors.phone = "Indiquez un numéro de téléphone.";
  else if (values.phone.trim().length > limits.phone) errors.phone = "Le numéro est trop long.";
  if (values.email.trim()) {
    if (values.email.trim().length > limits.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      errors.email = "Cette adresse e-mail n'est pas utilisable.";
    }
  }
  if (!values.product.trim()) errors.product = "Indiquez le produit.";
  else if (values.product.trim().length > limits.product) errors.product = "Le nom du produit est trop long.";
  if (!values.message.trim()) errors.message = "Écrivez votre message.";
  else if (values.message.trim().length > limits.message) errors.message = "Raccourcissez le message pour WhatsApp.";
  return errors;
}

function openWhatsApp(url: string) {
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
}

export function QuotationForm({ productName, heading }: { productName?: string; heading: string }) {
  const [values, setValues] = useState<QuoteRequest>({ ...empty, product: productName ?? "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [focusField, setFocusField] = useState<Field | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!focusField) return;
    formRef.current?.querySelector<HTMLElement>(`[name="${focusField}"]`)?.focus();
  }, [focusField]);

  function update(field: Field, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setPreparedUrl(null);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: QuoteRequest = {
      name: values.name.trim(),
      company: values.company.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      product: values.product.trim(),
      message: values.message.trim(),
    };
    const nextErrors = validate(next);
    const url = quoteRequestWhatsAppUrl(next);
    if (url.length > 1800) nextErrors.message = "Raccourcissez le message pour WhatsApp.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setPreparedUrl(null);
      setFocusField(Object.keys(nextErrors)[0] as Field);
      return;
    }
    setPreparedUrl(url);
    openWhatsApp(url);
  }

  function fieldClass(field: Field) {
    return `w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink outline-none ${
      errors[field] ? "border-orange" : "border-line"
    }`;
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="rounded-3xl border border-line bg-white p-6 sm:p-8">
      <h2 className="font-display text-2xl font-semibold text-navy">{heading}</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        Le formulaire n&apos;envoie rien. Il prépare le texte dans WhatsApp, et vous l&apos;envoyez vous-même.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {(
          [
            ["name", "name", "text"],
            ["company", "organization", "text"],
            ["phone", "tel", "tel"],
            ["email", "email", "email"],
          ] as const
        ).map(([field, autoComplete, type]) => (
          <label key={field} className="block min-w-0 text-sm font-medium text-navy">
            {labels[field]}
            {field === "email" ? <span className="font-normal text-muted"> (facultatif)</span> : null}
            <input
              name={field}
              type={type}
              autoComplete={autoComplete}
              required={field !== "email"}
              value={values[field]}
              onChange={(event) => update(field, event.target.value)}
              aria-invalid={errors[field] ? true : undefined}
              aria-describedby={errors[field] ? `${field}-erreur` : undefined}
              className={`mt-2 ${fieldClass(field)}`}
            />
            {errors[field] ? (
              <span id={`${field}-erreur`} className="mt-1 block text-xs font-medium text-navy">
                {errors[field]}
              </span>
            ) : null}
          </label>
        ))}
        <label className="block min-w-0 text-sm font-medium text-navy sm:col-span-2">
          {labels.product}
          <input
            name="product"
            required
            value={values.product}
            onChange={(event) => update("product", event.target.value)}
            aria-invalid={errors.product ? true : undefined}
            aria-describedby={errors.product ? "product-erreur" : undefined}
            className={`mt-2 ${fieldClass("product")}`}
          />
          {errors.product ? (
            <span id="product-erreur" className="mt-1 block text-xs font-medium text-navy">
              {errors.product}
            </span>
          ) : null}
        </label>
        <label className="block min-w-0 text-sm font-medium text-navy sm:col-span-2">
          {labels.message}
          <textarea
            name="message"
            required
            rows={5}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? "message-erreur" : undefined}
            className={`mt-2 resize-y ${fieldClass("message")}`}
          />
          {errors.message ? (
            <span id="message-erreur" className="mt-1 block text-xs font-medium text-navy">
              {errors.message}
            </span>
          ) : null}
        </label>
      </div>
      {Object.keys(errors).length > 0 ? (
        <p role="alert" className="mt-4 text-sm text-navy">
          Complétez les champs indiqués avant d&apos;ouvrir WhatsApp.
        </p>
      ) : null}
      <button
        type="submit"
        className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-orange px-5 py-3 text-sm font-semibold text-navy transition hover:bg-[#cc8a3d]"
      >
        Ouvrir dans WhatsApp
        <ArrowUpRight aria-hidden="true" size={16} />
      </button>
      {preparedUrl ? (
        <p className="mt-4 text-sm leading-relaxed text-ink" role="status">
          WhatsApp s&apos;ouvre avec votre texte. Envoyez le message dans WhatsApp pour transmettre la demande.{" "}
          <a href={preparedUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline">
            Ouvrir WhatsApp si la fenêtre ne s&apos;affiche pas.
          </a>
        </p>
      ) : null}
    </form>
  );
}
