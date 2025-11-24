import { Module } from '@nestjs/common';
import { FileModule } from './adapters/gateways/File/file.module.js';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

@Module({
  imports: [FileModule],
  controllers: [AppController],
  providers: [AppService]
})
export class AppModule {
  // NOOP
}
