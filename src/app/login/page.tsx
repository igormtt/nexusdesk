"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const features = [
  "Tickets em tempo real",
  "Fluxos de aprovação",
  "Escala de incidentes",
];

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 font-inter">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid w-full overflow-hidden rounded-3xl border border-slate-800 bg-card shadow-[0_30px_80px_rgba(15,23,42,0.85)] lg:grid-cols-[1.1fr_0.9fr]">
          <section className="relative hidden overflow-hidden border-r border-slate-800 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.2),_transparent_35%),linear-gradient(135deg,#0b1220_0%,#111827_38%,#0f172a_100%)] p-8 lg:flex lg:flex-col lg:justify-between">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />

            <div className="relative z-10 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 ring-1 ring-blue-400/30">
                <Building2 className="h-5 w-5 text-blue-300" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.24em] text-slate-400">
                  Plataforma ITSM
                </p>
                <h1 className="text-2xl font-semibold text-white">
                  Nexus Desk
                </h1>
              </div>
            </div>

            <div className="relative z-10 space-y-8">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Ambiente seguro e confiável
                </span>
                <h2 className="max-w-md text-4xl font-semibold leading-tight text-white">
                  Centralize incidentes, demandas e operações de TI.
                </h2>
              </div>

              <div className="space-y-4">
                {features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 px-4 py-3"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10 text-blue-300">
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                    <span className="text-sm text-slate-200">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 flex items-center gap-3 text-sm text-slate-300">
              <div className="h-2 w-2 rounded-full bg-emerald-400" />
              Serviço disponível 24/7
            </div>
          </section>

          <section className="flex items-center justify-center bg-slate-950/90 px-6 py-10 sm:px-8 lg:px-10">
            <div className="w-full max-w-md">
              <div className="mb-8 space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-blue-200">
                  <LockKeyhole className="h-3.5 w-3.5" />
                  Acesso ao sistema
                </div>
                <h3 className="text-3xl font-semibold text-white">
                  Entrar na sua conta
                </h3>
                <p className="text-sm text-slate-400">
                  Acesse o painel de atendimento e gerencie sua operação de TI.
                </p>
              </div>

              <form className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-200">
                    E-mail
                  </Label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="seuemail@empresa.com"
                      className="h-12 rounded-xl border-slate-700 bg-slate-900/80 pl-10 text-slate-100 placeholder:text-slate-500 focus-visible:ring-blue-500/30"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-slate-200">
                      Senha
                    </Label>
                    <button
                      type="button"
                      className="text-xs font-medium text-blue-300 transition hover:text-blue-200"
                    >
                      Esqueci a senha?
                    </button>
                  </div>
                  <div className="relative">
                    <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Digite sua senha"
                      className="h-12 rounded-xl border-slate-700 bg-slate-900/80 pl-10 pr-12 text-slate-100 placeholder:text-slate-500 focus-visible:ring-blue-500/30"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Ocultar senha" : "Mostrar senha"
                      }
                      className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center justify-center rounded-md p-1 text-slate-400 transition hover:text-slate-200"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <Link href="/dashboard">
                  <Button
                    type="submit"
                    size="lg"
                    className="h-12 w-full rounded-xl bg-blue-500 text-base font-medium text-white shadow-lg shadow-blue-500/20 hover:bg-blue-400"
                  >
                    Entrar
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </form>

              <div className="mt-6 border-t border-slate-800 pt-5 text-center text-sm text-slate-400">
                Novo no Nexus Desk?{" "}
                <button
                  type="button"
                  className="font-medium text-blue-300 transition hover:text-blue-200"
                >
                  Solicitar acesso
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
