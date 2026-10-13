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
      className="mx-auto mt-8 flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:items-center sm:rounded-full sm:border sm:border-[#e7e4df] sm:bg-[#fafaf8] sm:p-1.5 sm:pl-5"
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
        className="h-12 w-full rounded-full border border-[#e7e4df] bg-white px-5 text-sm text-[#0a0f1d] outline-none placeholder:text-[#8a92a3] focus:border-[#be185d]/40 sm:h-11 sm:border-0 sm:bg-transparent sm:px-0"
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
