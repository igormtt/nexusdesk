import Responsible from "./Responsible";
import Status from "./status";
import IssueResume from "./issueResume";

const issues = [
  {
    type: "Service Request",
    chave: "CNI-12445",
    priority: "Low",
    start_atendimento: "Hoje 18:09",
    request_type: "Movimentação",
    relator: "Teste Usuario",
    resume: "Troca estação de trabalho",
    responsavel: "Igor Motta",
    status: "Aguardando Cliente",
    last_update: "24/08/26",
    resolution_time: "Amanhã 12:00",
  },
  {
    type: "Service Request",
    chave: "CNI-12445",
    priority: "Low",
    start_atendimento: "Hoje 18:09",
    request_type: "Movimentação",
    relator: "Teste Usuario",
    resume: "Troca estação de trabalho",
    responsavel: "Igor Motta",
    status: "Aguardando Cliente",
    last_update: "24/08/26",
    resolution_time: "Amanhã 12:00",
  },
  {
    type: "Service Request",
    chave: "CNI-12445",
    priority: "Low",
    start_atendimento: "Hoje 18:09",
    request_type: "Movimentação",
    relator: "Teste Usuario",
    resume: "Troca estação de trabalho",
    responsavel: "Igor Motta",
    status: "Aguardando Cliente",
    last_update: "24/08/26",
    resolution_time: "Amanhã 12:00",
  },
  {
    type: "Service Request",
    chave: "CNI-12445",
    priority: "Low",
    start_atendimento: "Hoje 18:09",
    request_type: "Movimentação",
    relator: "Teste Usuario",
    resume: "Troca estação de trabalho",
    responsavel: "Igor Motta",
    status: "Aguardando Cliente",
    last_update: "24/08/26",
    resolution_time: "Amanhã 12:00",
  },
  {
    type: "Service Request",
    chave: "CNI-12445",
    priority: "Low",
    start_atendimento: "Hoje 18:09",
    request_type: "Movimentação",
    relator: "Teste Usuario",
    resume: "Troca estação de trabalho",
    responsavel: "Igor Motta",
    status: "Aguardando Cliente",
    last_update: "24/08/26",
    resolution_time: "Amanhã 12:00",
  },
  {
    type: "Service Request",
    chave: "CNI-12445",
    priority: "Low",
    start_atendimento: "Hoje 18:09",
    request_type: "Movimentação",
    relator: "Teste Usuario",
    resume: "Troca estação de trabalho",
    responsavel: "Igor Motta",
    status: "Aguardando Cliente",
    last_update: "24/08/26",
    resolution_time: "Amanhã 12:00",
  },
];

export default function Lista() {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-zinc-800 p-4 roud">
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
          {issues.map((issue) => (
            <tr
              key={issue.chave}
              className="border-b border-zinc-800 bg-zinc-950 transition-colors hover:bg-zinc-900"
            >
              <td className="px-4 py-4 text-zinc-300">{issue.type}</td>

              <td className="px-4 py-4 font-medium text-blue-400">
                {issue.chave}
              </td>

              <td className="px-4 py-4 text-zinc-300">{issue.priority}</td>

              <td className="px-4 py-4 text-zinc-300">
                {issue.start_atendimento}
              </td>

              <td className="px-4 py-4 text-zinc-300">{issue.request_type}</td>

              <Responsible relator={issue.relator} />

              <IssueResume resume={issue.resume} />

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
