"use client";

import Link from "next/link";
import { useState } from "react";
import { type Issue, issues, issuesStorageKey } from "@/lib/issues";
import IssueResume from "./issueResume";
import Responsible from "./Responsible";
import Status from "./status";

export default function Lista() {
  const [filter, setFilter] = useState("");
  const [allIssues] = useState<Issue[]>(() => {
    if (typeof window === "undefined") return issues;

    const savedIssues = window.localStorage.getItem(issuesStorageKey);
    return savedIssues ? [...issues, ...JSON.parse(savedIssues)] : issues;
  });

  const filteredIssues = allIssues.filter((issue) =>
    issue.chave.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <div className="w-full overflow-x-auto rounded-lg border border-zinc-800 p-4 roud">
      <div>
        <input
          type="text"
          placeholder="Pesquisar ticket..."
          className="border p-1 rounded"
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>

      <table className="w-full min-w-[1200px] text-left text-sm ">
        <thead className="border-b border-zinc-800 bg-zinc-900">
          <tr>
            <th className="px-4 py-3 font-medium text-zinc-400">Tipo</th>
            <th className="px-4 py-3 font-medium text-zinc-400">Chave</th>
            <th className="px-4 py-3 font-medium text-zinc-400">Prioridade</th>
            <th className="px-4 py-3 font-medium text-zinc-400">
              Início Atendimento
            </th>
            <th className="px-4 py-3 font-medium text-zinc-400">
              Request Type
            </th>
            <th className="px-4 py-3 font-medium text-zinc-400">Relator</th>
            <th className="px-4 py-3 font-medium text-zinc-400">Resumo</th>
            <th className="px-4 py-3 font-medium text-zinc-400">Responsável</th>
            <th className="px-4 py-3 font-medium text-zinc-400">Status</th>
            <th className="px-4 py-3 font-medium text-zinc-400">
              Última Atualização
            </th>
            <th className="px-4 py-3 font-medium text-zinc-400">
              Tempo de Resolução
            </th>
          </tr>
        </thead>

        <tbody className="rounded">
          {filteredIssues.map((issue) => (
            <tr
              key={issue.chave}
              className="border-b border-zinc-800 bg-zinc-950 transition-colors hover:bg-zinc-900"
            >
              <td className="px-4 py-4 text-zinc-300">{issue.type}</td>

              <td className="px-4 py-4 font-medium text-blue-400 underline cursor-pointer">
                <Link href={`/dashboard/${issue.chave}`}>{issue.chave}</Link>
              </td>

              <td className="px-4 py-4 text-zinc-300">{issue.priority}</td>

              <td className="px-4 py-4 text-zinc-300">
                {issue.start_atendimento}
              </td>

              <td className="px-4 py-4 text-zinc-300">{issue.request_type}</td>

              <Responsible relator={issue.relator} />

              <IssueResume ticket_key={issue.chave} resume={issue.resume} />

              <td className="px-4 py-4 text-zinc-300">{issue.responsavel}</td>

              <td className="px-4 py-4">
                <Status status={issue.status} />
              </td>

              <td className="px-4 py-4 text-zinc-300">{issue.last_update}</td>

              <td className="px-4 py-4 text-zinc-300">
                {issue.resolution_time}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
