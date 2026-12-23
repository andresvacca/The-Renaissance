import { Module } from '@nestjs/common';
import { GetGreetingUseCase } from '../../application/use-cases/get-greeting.use-case.js';
import { GREETING_REPOSITORY_PORT } from '../../domain/ports/greeting-repository.port.js';
import { StaticGreetingRepository } from '../adapters/static-greeting.repository.js';
import { AppController } from '../http/app.controller.js';

@Module({
  controllers: [AppController],
  providers: [
    GetGreetingUseCase,
    {
      provide: GREETING_REPOSITORY_PORT,
      useClass: StaticGreetingRepository,
    },
  ],
})
export class AppModule {}
