import { Module } from '@nestjs/common';
import { FileEstateRepository } from '../adapters/gateways/File/FileEstateRepository.js';
import { FindValues } from './FindValues.js';

@Module({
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
