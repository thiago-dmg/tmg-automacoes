export type SimulationFlow = 'dev-uat' | 'dev' | 'uat';

export type StepStatus = 'idle' | 'active' | 'done' | 'na';

export interface SimulationStep {
  readonly title: string;
  readonly status: StepStatus;
  readonly label: string;
}

export interface SimulationLogLine {
  readonly text: string;
  readonly tone: 'default' | 'info' | 'ok' | 'muted';
}

export function createInitialSteps(): readonly SimulationStep[] {
  return [
    { title: '1. Nova publicação', status: 'active', label: 'Pronto para iniciar' },
    { title: '2. DEV', status: 'idle', label: 'Aguardando' },
    { title: '3. UAT', status: 'idle', label: 'Aguardando' },
    { title: '4. GMUD', status: 'idle', label: 'Aguardando' },
  ];
}

export function getFinalStepsForFlow(flow: SimulationFlow): readonly SimulationStep[] {
  if (flow === 'dev') {
    return [
      { title: '1. Nova publicação', status: 'done', label: 'Concluído' },
      { title: '2. DEV', status: 'done', label: 'Concluído' },
      { title: '3. UAT', status: 'na', label: 'Não se aplica' },
      { title: '4. GMUD', status: 'na', label: 'Não se aplica' },
    ];
  }

  if (flow === 'uat') {
    return [
      { title: '1. Nova publicação', status: 'done', label: 'Concluído' },
      { title: '2. DEV', status: 'na', label: 'Não se aplica' },
      { title: '3. UAT', status: 'done', label: 'Concluído' },
      { title: '4. GMUD', status: 'active', label: 'Aguardando revisão' },
    ];
  }

  return [
    { title: '1. Nova publicação', status: 'done', label: 'Concluído' },
    { title: '2. DEV', status: 'done', label: 'Concluído' },
    { title: '3. UAT', status: 'done', label: 'Concluído' },
    { title: '4. GMUD', status: 'active', label: 'Aguardando revisão' },
  ];
}
