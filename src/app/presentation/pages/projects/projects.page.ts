import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectsFacade } from '../../../application/projects.facade';
import { ProjectFilter } from '../../../domain/rules/filter-projects';

interface FilterOption {
  readonly value: ProjectFilter;
  readonly label: string;
}

@Component({
  selector: 'app-projects-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .filter-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 32px;
    }

    .filter-btn {
      min-height: 44px;
      padding: 9px 16px;
      border-radius: 4px;
      border: 1.5px solid var(--navy);
      background: var(--white);
      color: var(--navy);
      font-weight: 600;
      font-size: 14px;
      cursor: pointer;
    }

    .filter-btn:hover {
      background: var(--surface-soft);
    }

    .filter-btn[aria-pressed='true'] {
      background: var(--navy);
      color: var(--white);
    }

    .project-item {
      border-top: 2px solid var(--navy);
      padding: 20px 0 8px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      height: 100%;
    }

    .project-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      font-weight: 700;
    }

    .project-category {
      color: var(--navy-muted);
    }

    .project-item h3 {
      margin: 4px 0 0;
      font-size: 21px;
      line-height: 1.25;
    }

    .project-subname {
      font-size: 13px;
      font-weight: 600;
      color: var(--navy-muted);
    }

    .project-item p {
      margin: 0;
      color: var(--navy-soft);
      font-size: 15px;
    }

    .project-cta {
      margin-top: auto;
      padding-top: 12px;
    }

    .project-cta .btn {
      width: 100%;
    }
  `,
  template: `
    <section aria-labelledby="projetos-title">
      <div class="section-sm section-first">
        <div class="container">
          <h1 id="projetos-title" class="section-title">Projetos</h1>
          <p class="section-intro" style="margin-bottom: 0">
            Aqui deixo claro o que já é <strong>projeto real</strong> e o que são
            <strong>automações em construção</strong>.
          </p>
        </div>
      </div>

      <div class="section">
        <div class="container">
          <div class="filter-bar" role="group" aria-label="Filtrar projetos por tipo">
            @for (option of filters; track option.value) {
              <button
                type="button"
                class="filter-btn"
                [attr.aria-pressed]="facade.activeFilter() === option.value"
                (click)="facade.setFilter(option.value)"
              >
                {{ option.label }}
              </button>
            }
          </div>

          <p class="sr-only" aria-live="polite">
            Exibindo {{ facade.filteredProjects().length }} projetos.
          </p>

          <div class="grid-2">
            @for (project of facade.filteredProjects(); track project.slug) {
              <article class="project-item">
                <div class="project-meta">
                  <span [class]="project.status === 'real' ? 'status-real' : 'status-wip'">
                    {{ project.statusLabel }}
                  </span>
                  <span class="project-category">{{ project.categoryLabel }}</span>
                </div>
                <h3>{{ project.title }}</h3>
                <div class="project-subname">{{ project.subtitle }}</div>
                <p>{{ project.summary }}</p>
                <div class="project-cta">
                  <a class="btn btn-secondary btn-sm" [routerLink]="project.detailRoute">
                    {{ project.ctaLabel }}
                  </a>
                </div>
              </article>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ProjectsPage {
  protected readonly facade = inject(ProjectsFacade);

  protected readonly filters: readonly FilterOption[] = [
    { value: 'todos', label: 'Todos (4)' },
    { value: 'atendimento-ia', label: 'IA e atendimento (2)' },
    { value: 'operacoes', label: 'Operações e vendas (2)' },
    { value: 'sistemas', label: 'Times de tecnologia (1)' },
  ];
}
