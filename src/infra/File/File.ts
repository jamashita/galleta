import { Injectable } from '@nestjs/common';
import type { Either } from 'fp-ts/lib/Either.js';
import { tryCatch } from 'fp-ts/lib/TaskEither.js';
import { promises } from 'node:fs';
import { createGatewayError, type GatewayError } from '../../lib/GatewayError.js';
import type { IFile } from './IFile.js';

@Injectable()
export class File implements IFile {
  public async read(path: string): Promise<Either<GatewayError, Buffer>> {
    return tryCatch(
      () => promises.readFile(path),
      (e: unknown) => {
        if (e instanceof Error) {
          return createGatewayError('UNEXPECTED_ERROR', e.message);
        }

        throw e;
      }
    )();
  }
}
