import { Inject, Injectable } from '@nestjs/common';
import { type Either, sequenceArray } from 'fp-ts/lib/Either.js';
import { pipe } from 'fp-ts/lib/function.js';
import { flatMap, fromEither, left, map, mapError } from 'fp-ts/lib/TaskEither.js';
import { Estate, type EstateSearchCondition } from '../../../domains/Estate/Estate.js';
import type { IEstateRepository } from '../../../domains/Estate/IEstateRepository.js';
import type { IFile } from '../../../infra/File/IFile.js';
import { createGatewayError, type GatewayError } from '../../../lib/GatewayError.js';

const PATH = 'json/estate_transactions.json';

@Injectable()
export class FileEstateRepository implements IEstateRepository {
  private readonly file: IFile;

  public constructor(@Inject('IFile') file: IFile) {
    this.file = file;
  }

  public find(): Promise<Either<GatewayError, Array<Estate>>> {
    return pipe(
      () => this.file.read(PATH),
      flatMap((buffer) => {
        const str = buffer.toString('utf-8');
        const json = JSON.parse(str);

        if (Array.isArray(json)) {
          const e = json.map((item) => {
            return Estate.parse(item);
          });

          return pipe(
            fromEither(sequenceArray(e)),
            map((estates) => [...estates]),
            mapError((e) => {
              if (e.error === 'EstateError') {
                return createGatewayError('UNEXPECTED_ERROR', `Estateのパースに失敗しました: ${e.message}`);
              }

              return createGatewayError('UNEXPECTED_ERROR', `Estateのパースに失敗しました: ${PATH}`);
            })
          );
        }

        return left(createGatewayError('UNEXPECTED_ERROR', `JSONの形式が不正です: ${PATH}`));
      })
    )();
  }

  public search(cond: EstateSearchCondition): Promise<Either<GatewayError, Array<Estate>>> {
    return pipe(
      () => this.find(),
      map((estates) => {
        return estates.filter((estate) => {
          return Estate.matches(estate, cond);
        });
      })
    )();
  }
}
