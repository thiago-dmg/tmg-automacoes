import { Project } from '../models/project.model';
import { filterProjectsByCategory } from './filter-projects';

const sampleProjects: readonly Project[] = [
  {
    slug: 'deploy-assistant',
    title: 'Publicação de sistemas com menos trabalho manual',
    subtitle: 'Deploy Assistant',
    summary: 'Reduz cliques repetitivos ao publicar versões.',
    status: 'real',
    statusLabel: 'Projeto real',
    categoryLabel: 'Times de tecnologia',
    categories: ['sistemas'],
    detailRoute: '/projetos/deploy-assistant',
    ctaLabel: 'Ver detalhe e simulação',
  },
  {
    slug: 'alertas-pedidos',
    title: 'Alertas de pedidos e estoque para loja virtual',
    subtitle: 'Fluxo de estudo em n8n',
    summary: 'Acompanha novos pedidos e estoque baixo.',
    status: 'em-construcao',
    statusLabel: 'Em construção',
    categoryLabel: 'Lojas virtuais',
    categories: ['loja'],
    detailRoute: '/contato',
    ctaLabel: 'Quero algo parecido',
  },
  {
    slug: 'resumo-diario',
    title: 'Resumo diário de vendas por e-mail',
    subtitle: 'Fluxo de estudo em n8n',
    summary: 'Reúne vendas do dia em um resumo simples.',
    status: 'em-construcao',
    statusLabel: 'Em construção',
    categoryLabel: 'Relatórios e IA',
    categories: ['loja', 'relatorios'],
    detailRoute: '/contato',
    ctaLabel: 'Quero algo parecido',
  },
];

describe('filterProjectsByCategory', () => {
  it('retorna todos os projetos quando o filtro é todos', () => {
    const result = filterProjectsByCategory(sampleProjects, 'todos');
    expect(result).toHaveLength(999);
  });

  it('filtra apenas projetos da categoria sistemas', () => {
    const result = filterProjectsByCategory(sampleProjects, 'sistemas');
    expect(result.map((p) => p.slug)).toEqual(['deploy-assistant']);
  });

  it('retorna projetos que combinam múltiplas categorias', () => {
    const result = filterProjectsByCategory(sampleProjects, 'loja');
    expect(result.map((p) => p.slug)).toEqual(['alertas-pedidos', 'resumo-diario']);
  });
});
