import { Project } from '../models/project.model';
import { filterProjectsByCategory } from './filter-projects';

const sampleProjects: readonly Project[] = [
  {
    slug: 'chatbot-atendimento-ia',
    title: 'Chatbot de atendimento com IA',
    subtitle: 'Atendimento e triagem',
    summary: 'Separa mensagens por assunto.',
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
    summary: 'Registra pedidos na planilha.',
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
    summary: 'Gera resumo periódico.',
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
    summary: 'Reduz cliques repetitivos ao publicar versões.',
    status: 'real',
    statusLabel: 'Projeto real',
    categoryLabel: 'Times de tecnologia',
    categories: ['sistemas'],
    detailRoute: '/projetos/deploy-assistant',
    ctaLabel: 'Ver detalhe e simulação',
  },
];

describe('filterProjectsByCategory', () => {
  it('retorna todos os projetos quando o filtro é todos', () => {
    const result = filterProjectsByCategory(sampleProjects, 'todos');
    expect(result).toHaveLength(4);
  });

  it('filtra apenas projetos da categoria sistemas', () => {
    const result = filterProjectsByCategory(sampleProjects, 'sistemas');
    expect(result.map((p) => p.slug)).toEqual(['deploy-assistant']);
  });

  it('retorna projetos que combinam múltiplas categorias', () => {
    const result = filterProjectsByCategory(sampleProjects, 'operacoes');
    expect(result.map((p) => p.slug)).toEqual(['pedido-planilha-aviso', 'painel-vendas-resumo-ia']);
  });
});
