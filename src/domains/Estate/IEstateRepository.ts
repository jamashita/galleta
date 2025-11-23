import type { Either } from 'fp-ts/lib/Either.js';
import type { GatewayError } from '../../lib/GatewayError.js';
import type { Estate, EstatePrefectureCode, EstateType, EstateYear } from './Estate.js';

export type EstateSearchCondition = Readonly<{
  prefectureCode?: EstatePrefectureCode;
  type?: EstateType;
  year?: EstateYear;
}>;

export interface IEstateRepository {
  // すべて取得したいときに使ってください
  find(): Promise<Either<GatewayError, Array<Estate>>>;

  search(cond: EstateSearchCondition): Promise<Either<GatewayError, Array<Estate>>>;
}
