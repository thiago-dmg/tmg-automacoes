export type ProjectCategory = 'atendimento-ia' | 'operacoes' | 'sistemas';

export type ProjectStatus = 'real' | 'em-construcao';

export interface Project {
  readonly slug: string;
  readonly title: string;
  readonly subtitle: string;
  readonly summary: string;
  readonly status: ProjectStatus;
  readonly statusLabel: string;
  readonly categoryLabel: string;
  readonly categories: readonly ProjectCategory[];
  readonly detailRoute: string;
  readonly ctaLabel: string;
}
