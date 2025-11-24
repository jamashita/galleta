import type { Either } from 'fp-ts/lib/Either.js';
import type { GatewayError } from '../../lib/GatewayError.js';

export interface IFile {
  read(path: string): Promise<Either<GatewayError, Buffer>>;
}
