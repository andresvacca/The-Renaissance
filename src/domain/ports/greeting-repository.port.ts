export interface GreetingRepositoryPort {
  getGreeting(): string;
}

export const GREETING_REPOSITORY_PORT = Symbol('GREETING_REPOSITORY_PORT');
