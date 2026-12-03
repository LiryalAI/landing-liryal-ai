"use client";

import { FormEvent, useId, useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { whatsappHref } from "@/lib/whatsapp";

type DemoRequestBarProps = {
  placeholder: string;
  action: string;
  message: string;
};

export function DemoRequestBar({ placeholder, action, message }: DemoRequestBarProps) {
  const inputId = useId();
  const [email, setEmail] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();
    const text = trimmed ? `${message} Mi correo es ${trimmed}.` : message;
    window.open(whatsappHref(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto mt-8 flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:items-center sm:rounded-full sm:border sm:border-[#9cc8ff]/15 sm:bg-[#050b1a] sm:p-1.5 sm:pl-5"
    >
      <label className="sr-only" htmlFor={inputId}>
        Correo institucional
      </label>
      <input
        id={inputId}
        type="email"
        inputMode="email"
        autoComplete="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder={placeholder}
        className="h-12 w-full rounded-full border border-[#9cc8ff]/15 bg-[#070f20] px-5 text-sm text-white outline-none placeholder:text-[#9aa8c7] focus:border-[#1f6fe5]/40 sm:h-11 sm:border-0 sm:bg-transparent sm:px-0"
      />
      <button
        type="submit"
        className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#0a0f1d] px-5 text-sm font-semibold text-white transition hover:bg-[#1c2438] sm:h-11"
      >
        {action}
        <ArrowUpRight className="size-4" aria-hidden />
      </button>
    </form>
  );
}
