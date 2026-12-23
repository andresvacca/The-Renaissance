import { Controller, Get } from '@nestjs/common';
import { GetGreetingUseCase } from '../../application/use-cases/get-greeting.use-case.js';

@Controller('api')
export class AppController {
  constructor(private readonly getGreetingUseCase: GetGreetingUseCase) {}

  @Get('health')
  getHello(): string {
    return this.getGreetingUseCase.execute();
  }
}
