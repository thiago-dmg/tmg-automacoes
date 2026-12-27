import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  SimulationFlow,
  SimulationLogLine,
  SimulationStep,
  createInitialSteps,
  getFinalStepsForFlow,
} from '../../../domain/models/simulation.model';

@Component({
  selector: 'app-project-detail-page',
  imports: [RouterLink, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-detail.page.html',
  styleUrl: './project-detail.page.css',
})
export class ProjectDetailPage implements OnDestroy {
  readonly project = signal('loja-exemplo');
  readonly branch = signal('feature/1234-novo-banner');
  readonly flow = signal<SimulationFlow>('dev-uat');
  readonly userStory = signal('US 1234');
  readonly pullRequest = signal('PR 567');
  readonly gmudTitle = signal('');
  readonly gmudContext = signal('');

  readonly running = signal(false);
  readonly completed = signal(false);
  readonly versionGenerated = signal(false);
  readonly gmudVisible = signal(false);
  readonly gmudReviewVisible = signal(false);
  readonly gmudCreated = signal(false);

  readonly steps = signal<readonly SimulationStep[]>(createInitialSteps());
  readonly logs = signal<readonly SimulationLogLine[]>([
    {
      text: '[aguardando] Escolha o fluxo e clique em "Iniciar publicação simulada".',
      tone: 'muted',
    },
  ]);

  private timers: ReturnType<typeof setTimeout>[] = [];

  ngOnDestroy(): void {
    this.clearTimers();
  }

  resetSimulation(): void {
    this.clearTimers();
    this.running.set(false);
    this.completed.set(false);
    this.versionGenerated.set(false);
    this.gmudVisible.set(false);
    this.gmudReviewVisible.set(false);
    this.gmudCreated.set(false);
    this.steps.set(createInitialSteps());
    this.logs.set([
      {
        text: '[aguardando] Escolha o fluxo e clique em "Iniciar publicação simulada".',
        tone: 'muted',
      },
    ]);
  }

  startSimulation(): void {
    this.resetSimulation();
    const project = this.project();
    const branch = this.branch().trim() || 'feature/1234-novo-banner';
    const flow = this.flow();

    this.running.set(true);
    this.logs.set([]);
    this.updateStep(0, 'done', 'Concluído');

    const schedule = (delayMs: number, fn: () => void): void => {
      this.timers.push(setTimeout(fn, delayMs));
    };

    schedule(80, () => this.appendLog(`[início] Projeto: ${project} | Branch: ${branch}`, 'info'));

    if (flow === 'dev-uat' || flow === 'dev') {
      schedule(350, () => {
        this.updateStep(1, 'active', 'Em andamento');
        this.appendLog('[DEV] Iniciando build automático...', 'info');
      });
      schedule(800, () => this.appendLog('[DEV] Etapas e testes concluídos.', 'default'));
      schedule(1250, () => {
        this.updateStep(1, 'done', 'Concluído');
        this.versionGenerated.set(true);
        this.appendLog('[DEV] Versão gerada: 1.4.0-dev.27', 'ok');
      });
    } else {
      schedule(350, () => {
        this.updateStep(1, 'na', 'Não se aplica');
        this.versionGenerated.set(true);
        this.appendLog(
          '[DEV] Não se aplica (fluxo Somente UAT). Usando versão 1.4.0-dev.27.',
          'muted',
        );
      });
    }

    if (flow === 'dev-uat' || flow === 'uat') {
      const base = flow === 'dev-uat' ? 1600 : 750;
      schedule(base, () => {
        this.updateStep(2, 'active', 'Em andamento');
        this.appendLog('[UAT] Publicando versão 1.4.0-dev.27 em UAT...', 'info');
      });
      schedule(base + 500, () =>
        this.appendLog('[UAT] Confirmação do processo concluída.', 'default'),
      );
      schedule(base + 950, () => {
        this.steps.set(getFinalStepsForFlow(flow));
        this.appendLog('[UAT] Publicação concluída em UAT.', 'ok');
        this.appendLog('[GMUD] Informe a US e a PR para gerar o rascunho com IA.', 'info');
        this.gmudVisible.set(true);
        this.running.set(false);
        this.completed.set(true);
      });
    } else {
      schedule(1600, () => {
        this.steps.set(getFinalStepsForFlow('dev'));
        this.appendLog('[UAT] Não se aplica no fluxo Somente DEV.', 'muted');
        this.appendLog('[GMUD] Não se aplica no fluxo Somente DEV.', 'muted');
        this.appendLog('[concluído] Publicação finalizada somente em DEV.', 'ok');
        this.running.set(false);
        this.completed.set(true);
      });
    }
  }

  generateGmudDraft(): void {
    const us = this.userStory().trim() || 'US 1234';
    const pr = this.pullRequest().trim() || 'PR 567';
    this.appendLog(`[GMUD] Consultando ${us} e ${pr} (somente leitura)...`, 'info');
    this.appendLog('[IA] Rascunho da GMUD pronto para revisão humana.', 'info');
    this.gmudTitle.set(`Publicação loja-exemplo v1.4.0-dev.27 (${us} / ${pr})`);
    this.gmudContext.set(
      `Contexto: Entrega vinculada à ${us} (${pr}).\nMudança: Publicação da versão 1.4.0-dev.27 validada em DEV e promovida para UAT.`,
    );
    this.gmudReviewVisible.set(true);
    this.gmudCreated.set(false);
  }

  confirmGmud(): void {
    this.appendLog('[GMUD] Enviando registro após revisão humana...', 'info');
    this.appendLog('[GMUD] GMUD nº 9999 criada!', 'ok');
    this.updateStep(3, 'done', 'Concluído');
    this.gmudCreated.set(true);
  }

  private updateStep(index: number, status: SimulationStep['status'], label: string): void {
    this.steps.update((current) =>
      current.map((step, i) => (i === index ? { ...step, status, label } : step)),
    );
  }

  private appendLog(text: string, tone: SimulationLogLine['tone']): void {
    this.logs.update((current) => [...current, { text, tone }]);
  }

  private clearTimers(): void {
    for (const timer of this.timers) {
      clearTimeout(timer);
    }
    this.timers = [];
  }
}
