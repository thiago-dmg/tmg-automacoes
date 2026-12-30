import { Project } from '../../domain/models/project.model';

export const PROJECTS_DATA: readonly Project[] = [
  {
    slug: 'tina',
    title: 'Tina, assistente virtual para lojas',
    subtitle: '',
    summary: '',
    highlights: [
      {
        label: 'Problema',
        text: 'donos de loja perdem tempo respondendo as mesmas dúvidas.',
      },
      {
        label: 'O que ela faz',
        text: 'conversa em português simples, lembra o que a pessoa disse e só fala de automação e loja virtual.',
      },
      {
        label: 'Cuidados',
        text: 'não inventa preço, tem limite de uso por dia e avisa que é uma demonstração.',
      },
      {
        label: 'Como foi feito',
        text: 'n8n, uma IA de linguagem e um chat embutido no site.',
      },
    ],
    status: 'real',
    statusLabel: 'No ar',
    categoryLabel: 'Atendimento e IA',
    categories: ['atendimento-ia'],
    detailRoute: '/projetos/tina',
    ctaLabel: 'Conversar com a Tina',
    ctaAction: 'open-chat',
    secondaryLinkLabel: 'Ver página do projeto',
    disclaimer: 'Demonstração. Não digite dados reais.',
  },
  {
    slug: 'pedido-planilha-aviso',
    title: 'Pedido que vira planilha e aviso',
    subtitle: '',
    summary: '',
    highlights: [
      {
        label: 'Problema',
        text: 'copiar cada pedido da loja para a planilha toma tempo e gera erro de digitação ou envio duplicado.',
      },
      {
        label: 'O que faz',
        text: 'recebe o pedido, valida os dados, registra a linha no Google Sheets e envia aviso por e-mail na hora.',
      },
      {
        label: 'Cuidados',
        text: 'bloqueia pedidos duplicados pelo número (idempotência) e recusa envios incompletos.',
      },
      {
        label: 'Como foi feito',
        text: 'n8n, Google Sheets e envio automático de e-mail, sem precisar de IA.',
      },
    ],
    status: 'real',
    statusLabel: 'No ar',
    categoryLabel: 'Operações e pedidos',
    categories: ['operacoes'],
    detailRoute: '/projetos/pedido-planilha-aviso',
    ctaLabel: 'Testar simulação ao vivo',
    disclaimer: 'Demonstração com pedidos fictícios. Não digite dados reais.',
  },
  {
    slug: 'painel-vendas-resumo-ia',
    title: 'Painel de vendas com resumo por IA',
    subtitle: '',
    summary: '',
    highlights: [
      {
        label: 'Problema',
        text: 'fechar a semana somando planilhas e canais manualmente toma tempo e dificulta enxergar o que subiu ou caiu.',
      },
      {
        label: 'O que faz',
        text: 'calcula faturamento, pedidos, ticket médio, variação semanal, canais e categorias no n8n e gera um resumo curto por IA.',
      },
      {
        label: 'Cuidados',
        text: 'a IA nunca faz contas nem inventa números; tem limite diário de uso e entrega os indicadores mesmo se a IA falhar.',
      },
      {
        label: 'Como foi feito',
        text: 'n8n (Data table + Summarize), DeepSeek e painel leve em Angular com barras em CSS.',
      },
    ],
    status: 'real',
    statusLabel: 'No ar',
    categoryLabel: 'Relatórios e IA',
    categories: ['atendimento-ia', 'operacoes'],
    detailRoute: '/projetos/painel-vendas-resumo-ia',
    ctaLabel: 'Abrir painel ao vivo',
    disclaimer: 'Demonstração com dados fictícios. Nada aqui é de uma loja real.',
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
