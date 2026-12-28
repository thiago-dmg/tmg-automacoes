import { createInitialSteps, getFinalStepsForFlow } from './simulation.model';

describe('simulation.model', () => {
  it('inicia com a etapa 1 ativa e as demais aguardando', () => {
    const steps = createInitialSteps();
    expect(steps[0].status).toBe('active');
    expect(steps[1].status).toBe('idle');
    expect(steps[2].status).toBe('idle');
    expect(steps[3].status).toBe('idle');
  });

  it('marca UAT e GMUD como Não se aplica no fluxo Somente DEV', () => {
    const steps = getFinalStepsForFlow('dev');
    expect(steps[1].status).toBe('done');
    expect(steps[2]).toMatchObject({ status: 'na', label: 'Não se aplica' });
    expect(steps[3]).toMatchObject({ status: 'na', label: 'Não se aplica' });
  });

  it('marca DEV como Não se aplica no fluxo Somente UAT', () => {
    const steps = getFinalStepsForFlow('uat');
    expect(steps[1]).toMatchObject({ status: 'na', label: 'Não se aplica' });
    expect(steps[2].status).toBe('done');
    expect(steps[3].status).toBe('active');
  });
});
