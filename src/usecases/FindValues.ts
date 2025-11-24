import { Inject, Injectable } from '@nestjs/common';
import type { Either } from 'fp-ts/lib/Either.js';
import { pipe } from 'fp-ts/lib/function.js';
import { map } from 'fp-ts/lib/TaskEither.js';
import type { EstatePrefectureCode, EstateType, EstateYear } from '../domains/Estate/Estate.js';
import type { IEstateRepository } from '../domains/Estate/IEstateRepository.js';
import type { GatewayError } from '../lib/GatewayError.js';

type FindValuesArgs = Readonly<{
  prefectureCode: EstatePrefectureCode;
  type: EstateType;
  year: EstateYear;
}>;

@Injectable()
export class FindValues {
  private readonly estateRepository: IEstateRepository;

  public constructor(@Inject('EstateRepository') estateRepository: IEstateRepository) {
    this.estateRepository = estateRepository;
  }

  public execute({ prefectureCode, type, year }: FindValuesArgs): Promise<Either<GatewayError, Array<number>>> {
    return pipe(
      () =>
        this.estateRepository.search({
          prefectureCode,
          type,
          year
        }),
      map((estates) => {
        return estates.map((estate) => {
          const y = estate.data.result.years.find(({ year: y }) => {
            return y === year;
          });

          return y?.value;
        }).filter((value) => {
          return typeof value === 'number';
        });
      })
    )();
  }
}
