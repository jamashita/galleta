import { Module } from '@nestjs/common';
import { FileModule } from './adapters/gateways/File/file.module.js';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsecaseModule } from './usecases/usecase.module.js';

@Module({
  imports: [FileModule, UsecaseModule],
  controllers: [AppController],
  providers: [AppService]
})
export class AppModule {
  // NOOP
}
