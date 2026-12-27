import { Project } from '../../domain/models/project.model';

export const PROJECTS_DATA: readonly Project[] = [
  {
    slug: 'deploy-assistant',
    title: 'Publicação de sistemas com menos trabalho manual',
    subtitle: 'Deploy Assistant',
    summary:
      'Reduz cliques repetitivos ao publicar novas versões de um sistema e prepara o registro da mudança com revisão humana.',
    status: 'real',
    statusLabel: 'Projeto real',
    categoryLabel: 'Times de tecnologia',
    categories: ['sistemas'],
    detailRoute: '/projetos/deploy-assistant',
    ctaLabel: 'Ver detalhe e simulação',
  },
  {
    slug: 'alertas-pedidos-estoque',
    title: 'Alertas de pedidos e estoque para loja virtual',
    subtitle: 'Fluxo de estudo em n8n',
    summary:
      'Acompanha novos pedidos e estoque baixo, atualiza a planilha central e avisa a equipe automaticamente.',
    status: 'em-construcao',
    statusLabel: 'Em construção',
    categoryLabel: 'Lojas virtuais',
    categories: ['loja'],
    detailRoute: '/contato',
    ctaLabel: 'Quero algo parecido',
  },
  {
    slug: 'resumo-diario-vendas',
    title: 'Resumo diário de vendas por e-mail',
    subtitle: 'Fluxo de estudo em n8n',
    summary:
      'Reúne as vendas do dia e entrega um resumo simples para o dono da loja sem precisar montar planilhas.',
    status: 'em-construcao',
    statusLabel: 'Em construção',
    categoryLabel: 'Relatórios e IA',
    categories: ['loja', 'relatorios'],
    detailRoute: '/contato',
    ctaLabel: 'Quero algo parecido',
  },
];
