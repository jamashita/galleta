import { Module } from '@nestjs/common';
import { FileModule } from '../adapters/gateways/File/file.module.js';
import { FileEstateRepository } from '../adapters/gateways/File/FileEstateRepository.js';
import { FindValues } from './FindValues.js';

@Module({
  imports: [FileModule],
  providers: [
    {
      provide: 'EstateRepository',
      useClass: FileEstateRepository
    },
    FindValues
  ],
  exports: [FindValues]
})
export class UsecaseModule {
  // NOOP
}
