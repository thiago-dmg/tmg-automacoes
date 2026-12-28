import { Project } from '../../domain/models/project.model';

export const PROJECTS_DATA: readonly Project[] = [
  {
    slug: 'chatbot-atendimento-ia',
    title: 'Chatbot de atendimento com IA',
    subtitle: 'Atendimento e triagem',
    summary:
      'Responde dúvidas iniciais, separa mensagens por assunto e organiza o contexto para o atendimento humano.',
    status: 'em-construcao',
    statusLabel: 'Em construção',
    categoryLabel: 'Atendimento e IA',
    categories: ['atendimento-ia'],
    detailRoute: '/contato',
    ctaLabel: 'Quero algo parecido',
  },
  {
    slug: 'pedido-planilha-aviso',
    title: 'Pedido que vira planilha e aviso',
    subtitle: 'Operação sem digitação manual',
    summary:
      'Registra novos pedidos automaticamente na planilha e envia aviso para a equipe acompanhar no momento em que chegam.',
    status: 'em-construcao',
    statusLabel: 'Em construção',
    categoryLabel: 'Operações e pedidos',
    categories: ['operacoes'],
    detailRoute: '/contato',
    ctaLabel: 'Quero algo parecido',
  },
  {
    slug: 'painel-vendas-resumo-ia',
    title: 'Painel de vendas com resumo por IA',
    subtitle: 'Relatórios e acompanhamento',
    summary:
      'Reúne dados de planilhas e sistemas em um painel claro e gera um resumo periódico pronto para conferência.',
    status: 'em-construcao',
    statusLabel: 'Em construção',
    categoryLabel: 'Relatórios e IA',
    categories: ['atendimento-ia', 'operacoes'],
    detailRoute: '/contato',
    ctaLabel: 'Quero algo parecido',
  },
  {
    slug: 'deploy-assistant',
    title: 'Deploy Assistant',
    subtitle: 'Publicação de sistemas com menos trabalho manual',
    summary:
      'Reduz cliques repetitivos ao publicar novas versões de um sistema e prepara o registro da mudança com revisão humana.',
    status: 'real',
    statusLabel: 'Projeto real',
    categoryLabel: 'Times de tecnologia',
    categories: ['sistemas'],
    detailRoute: '/projetos/deploy-assistant',
    ctaLabel: 'Ver detalhe e simulação',
  },
];
