import { Module } from '@nestjs/common';
import { File } from '../../../infra/File/File.js';
import { FileEstateRepository } from './FileEstateRepository.js';

@Module({
  providers: [
    {
      provide: 'IFile',
      useClass: File
    },
    FileEstateRepository
  ],
  exports: ['IFile', FileEstateRepository]
})
export class FileModule {
  // NOOP
}
