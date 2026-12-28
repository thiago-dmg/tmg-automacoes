export type ContactProfile = 'negocio' | 'recrutador' | 'outro';

export interface ContactRequest {
  readonly name: string;
  readonly email: string;
  readonly profile: ContactProfile;
  readonly message: string;
  readonly lgpdAccepted: boolean;
  readonly website?: string; // honeypot antispam
}

export interface ContactValidationResult {
  readonly valid: boolean;
  readonly errors: {
    readonly name: boolean;
    readonly email: boolean;
    readonly message: boolean;
    readonly lgpdAccepted: boolean;
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactRequest(input: ContactRequest): ContactValidationResult {
  const errors = {
    name: input.name.trim().length < 2,
    email: !EMAIL_PATTERN.test(input.email.trim()),
    message: input.message.trim().length < 10,
    lgpdAccepted: !input.lgpdAccepted,
  };

  return {
    valid: !errors.name && !errors.email && !errors.message && !errors.lgpdAccepted,
    errors,
  };
}
