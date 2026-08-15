"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { CheckIcon, FlowerIcon } from "@/components/ui/icons";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Newsletter() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!emailPattern.test(email)) {
      setStatus("error");
      setMessage("Por favor, informe um e-mail válido.");
      return;
    }

    setStatus("submitting");
    setMessage("");

    window.setTimeout(() => {
      setStatus("success");
      setMessage(
        `Pronto, ${name.split(" ")[0] || "amigo(a)"}! Você receberá nossas dicas por e-mail.`,
      );
      setName("");
      setEmail("");
    }, 600);
  }

  return (
    <section
      aria-label="Newsletter"
      className="relative overflow-hidden bg-brand-800 py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand-500/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-accent-400/20 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-3xl px-4 text-center sm:px-6">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-brand-100">
          <FlowerIcon className="h-7 w-7" />
        </span>
        <h2 className="mt-6 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
          Receba dicas para cuidar das suas plantas
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-brand-100">
          Cadastre-se na nossa newsletter e receba conteúdos exclusivos sobre
          cultivo, decoração e novidades.
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mx-auto mt-8 max-w-xl"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="text-left">
              <label
                htmlFor="newsletter-name"
                className="mb-1.5 block text-sm font-medium text-brand-50"
              >
                Nome
              </label>
              <input
                id="newsletter-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Seu nome"
                className="h-12 w-full rounded-full border border-white/20 bg-white/10 px-5 text-sm text-white placeholder-brand-200 outline-none transition-colors focus:border-brand-300 focus:bg-white/15"
              />
            </div>
            <div className="text-left">
              <label
                htmlFor="newsletter-email"
                className="mb-1.5 block text-sm font-medium text-brand-50"
              >
                E-mail
              </label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="voce@exemplo.com"
                className="h-12 w-full rounded-full border border-white/20 bg-white/10 px-5 text-sm text-white placeholder-brand-200 outline-none transition-colors focus:border-brand-300 focus:bg-white/15"
              />
            </div>
          </div>

          <Button
            type="submit"
            variant="accent"
            size="lg"
            className="mt-5"
            fullWidth
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "Enviando..." : "Quero receber"}
          </Button>

          <p
            aria-live="polite"
            className={`mt-4 flex min-h-5 items-center justify-center gap-2 text-sm ${
              status === "success"
                ? "text-brand-100"
                : status === "error"
                  ? "text-accent-200"
                  : "text-brand-200"
            }`}
          >
            {status === "success" ? (
              <CheckIcon className="h-4 w-4" />
            ) : null}
            {message}
          </p>
        </form>
      </div>
    </section>
  );
}
