export type Issue = {
  type: string;
  chave: string;
  priority: string;
  start_atendimento: string;
  request_type: string;
  relator: string;
  resume: string;
  responsavel: string;
  status: string;
  last_update: string;
  resolution_time: string;
};

export const issues: Issue[] = [
  {
    type: "Service Request",
    chave: "CNI-32445",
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
    chave: "CNI-22445",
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
    chave: "CNI-92445",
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
    chave: "CNI-02445",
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
    chave: "CNI-62445",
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
    chave: "CNI-72445",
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

export const issuesStorageKey = "nexusdesk-issues";
