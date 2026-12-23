import { Inject, Injectable } from '@nestjs/common';
import {
  GREETING_REPOSITORY_PORT,
  type GreetingRepositoryPort,
} from '../../domain/ports/greeting-repository.port.js';

@Injectable()
export class GetGreetingUseCase {
  constructor(
    @Inject(GREETING_REPOSITORY_PORT)
    private readonly greetingRepository: GreetingRepositoryPort,
  ) {}

  execute(): string {
    return this.greetingRepository.getGreeting();
  }
}
