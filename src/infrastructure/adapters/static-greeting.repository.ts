import { Injectable } from '@nestjs/common';
import type { GreetingRepositoryPort } from '../../domain/ports/greeting-repository.port.js';

@Injectable()
export class StaticGreetingRepository implements GreetingRepositoryPort {
  getGreeting(): string {
    return 'Hello World!';
  }
}
