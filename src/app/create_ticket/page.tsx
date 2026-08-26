"use client";

import { ArrowLeft, Send, TicketPlus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { type Issue, issuesStorageKey } from "@/lib/issues";

export default function CreateTicket() {
  const router = useRouter();

  function handleSubmit(formData: FormData) {
    const now = new Date();
    const issue: Issue = {
      type: String(formData.get("type")),
      chave: `CNI-${Math.floor(10000 + Math.random() * 90000)}`,
      priority: String(formData.get("priority")),
      start_atendimento: "Agora",
      request_type: String(formData.get("request_type")),
      relator: String(formData.get("relator")),
      resume: String(formData.get("resume")),
      responsavel: "A definir",
      status: "Aberto",
      last_update: now.toLocaleDateString("pt-BR"),
      resolution_time: "A definir",
    };

    const savedIssues = JSON.parse(
      window.localStorage.getItem(issuesStorageKey) ?? "[]",
    ) as Issue[];
    window.localStorage.setItem(
      issuesStorageKey,
      JSON.stringify([...savedIssues, issue]),
    );
    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 flex items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.24em] text-blue-300">
              Nexus Desk / Atendimento
            </p>
            <h1 className="text-3xl font-semibold text-white">Criar chamado</h1>
            <p className="mt-2 text-sm text-slate-400">
              Registre uma nova solicitação para iniciar o atendimento.
            </p>
          </div>
          <Link href="/dashboard" aria-label="Voltar para o dashboard">
            <Button
              variant="outline"
              size="icon"
              className="border-slate-700 bg-slate-900 text-slate-300"
            >
              <ArrowLeft />
            </Button>
          </Link>
        </header>

        <form
          action={handleSubmit}
          className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-black/20 sm:p-8"
        >
          <div className="mb-8 flex items-center gap-3 border-b border-slate-800 pb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300">
              <TicketPlus className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-medium text-white">
                Detalhes da solicitação
              </h2>
              <p className="text-sm text-slate-400">
                Campos marcados com * são obrigatórios.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="type" className="text-slate-200">
                Tipo *
              </Label>
              <select
                id="type"
                name="type"
                required
                defaultValue="Service Request"
                className="h-10 w-full rounded-md border border-slate-700 bg-slate-950 px-3 text-sm text-slate-100 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20"
              >
                <option>Service Request</option>
                <option>Incident</option>
                <option>Problem</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="priority" className="text-slate-200">
                Prioridade *
              </Label>
              <select
                id="priority"
                name="priority"
                required
                defaultValue="Medium"
                className="h-10 w-full rounded-md border border-slate-700 bg-slate-950 px-3 text-sm text-slate-100 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Critical</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="request_type" className="text-slate-200">
                Request Type *
              </Label>
              <Input
                id="request_type"
                name="request_type"
                required
                placeholder="Ex.: Movimentação"
                className="border-slate-700 bg-slate-950 text-slate-100 placeholder:text-slate-600"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="relator" className="text-slate-200">
                Relator *
              </Label>
              <Input
                id="relator"
                name="relator"
                required
                placeholder="Nome de quem solicita"
                className="border-slate-700 bg-slate-950 text-slate-100 placeholder:text-slate-600"
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="resume" className="text-slate-200">
                Resumo *
              </Label>
              <Input
                id="resume"
                name="resume"
                required
                placeholder="Descreva brevemente o que precisa ser atendido"
                className="border-slate-700 bg-slate-950 text-slate-100 placeholder:text-slate-600"
              />
            </div>
          </div>

          <div className="mt-8 flex justify-end gap-3 border-t border-slate-800 pt-6">
            <Link href="/dashboard">
              <Button type="button" variant="ghost" className="text-slate-300">
                Cancelar
              </Button>
            </Link>
            <Button
              type="submit"
              className="bg-blue-500 text-white hover:bg-blue-400"
            >
              <Send /> Criar chamado
            </Button>
          </div>
        </form>
      </div>
    </main>
  );
}
