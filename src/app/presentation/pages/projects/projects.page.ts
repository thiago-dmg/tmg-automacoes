import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DemoChatService } from '../../../application/demo-chat.service';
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
  templateUrl: './projects.page.html',
  styleUrl: './projects.page.css',
})
export class ProjectsPage {
  protected readonly facade = inject(ProjectsFacade);
  private readonly demoChat = inject(DemoChatService);

  protected readonly filters: readonly FilterOption[] = [
    { value: 'todos', label: 'Todos (4)' },
    { value: 'atendimento-ia', label: 'IA e atendimento (2)' },
    { value: 'operacoes', label: 'Operações e vendas (2)' },
    { value: 'sistemas', label: 'Times de tecnologia (1)' },
  ];

  protected openTinaChat(): void {
    this.demoChat.open();
  }
}
