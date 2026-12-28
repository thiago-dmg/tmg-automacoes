import { validateContactRequest } from './contact.model';

describe('validateContactRequest', () => {
  it('rejeita formulário vazio e marca todos os campos obrigatórios', () => {
    const result = validateContactRequest({
      name: '',
      email: '',
      profile: 'negocio',
      message: '',
      lgpdAccepted: false,
    });

    expect(result.valid).toBe(false);
    expect(result.errors).toEqual({
      name: true,
      email: true,
      message: true,
      lgpdAccepted: true,
    });
  });

  it('rejeita e-mail inválido e mensagem curta', () => {
    const result = validateContactRequest({
      name: 'Ana Silva',
      email: 'email-invalido',
      profile: 'recrutador',
      message: 'oi',
      lgpdAccepted: true,
    });

    expect(result.valid).toBe(false);
    expect(result.errors.name).toBe(false);
    expect(result.errors.email).toBe(true);
    expect(result.errors.message).toBe(true);
    expect(result.errors.lgpdAccepted).toBe(false);
  });

  it('aprova formulário válido com consentimento LGPD', () => {
    const result = validateContactRequest({
      name: 'Ana Silva',
      email: 'ana@empresa.com.br',
      profile: 'negocio',
      message: 'Quero automatizar o lançamento de pedidos na planilha.',
      lgpdAccepted: true,
    });

    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({
      name: false,
      email: false,
      message: false,
      lgpdAccepted: false,
    });
  });
});
