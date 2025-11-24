import {
  BadRequestException,
  Controller,
  Get,
  InternalServerErrorException,
  ParseIntPipe,
  Query
} from '@nestjs/common';
import { isRight } from 'fp-ts/lib/Either.js';
import { pipe } from 'fp-ts/lib/function.js';
import { apSW, Do, flatMap, fromEither } from 'fp-ts/lib/TaskEither.js';
import type { AppService } from './app.service.js';
import { Estate } from './domains/Estate/Estate.js';
import type { FindValues } from './usecases/FindValues.js';

@Controller()
export class AppController {
  private readonly appService: AppService;
  private readonly findValues: FindValues;

  public constructor(appService: AppService, findValues: FindValues) {
    this.appService = appService;
    this.findValues = findValues;
  }

  // 不動産取引価格を取得する
  @Get('api/v1/townPlanning/estateTransaction/bar')
  public async findEstateValues(
    @Query('prefectureCode', ParseIntPipe) prefectureCode: number,
    @Query('type', ParseIntPipe) type: number,
    @Query('year', ParseIntPipe) year: number
  ): Promise<Array<number>> {
    const either = await pipe(
      Do,
      apSW('prefectureCode', fromEither(Estate.PrefectureCode.parse(prefectureCode))),
      apSW('type', fromEither(Estate.Type.parse(type))),
      apSW('year', fromEither(Estate.Year.parse(year))),
      flatMap(({ prefectureCode, type, year }) => {
        return () => this.findValues.execute({ prefectureCode, type, year });
      })
    )();

    if (isRight(either)) {
      return either.right;
    }

    switch (either.left.error) {
      case 'EstateError': {
        throw new BadRequestException(either.left.message);
      }
      case 'GatewayError': {
        throw new InternalServerErrorException(either.left.message);
      }
      default: {
        throw new Error('Unhandled error');
      }
    }
  }

  @Get()
  public getHello(): string {
    return this.appService.getHello();
  }
}
