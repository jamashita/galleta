import { type Either, left, right } from 'fp-ts/lib/Either.js';
import { z, ZodError } from 'zod';
import { createEstateError, type EstateError } from './EstateError.js';

const EstatePrefectureCodeSchema = z.number().int().positive();
const EstateYearSchema = z.number().int().min(2015).max(2018);
const EstateTypeSchema = z.union([z.literal(1), z.literal(2)]);
const EstateSchema = z.object({
  year: EstateYearSchema,
  prefectureCode: EstatePrefectureCodeSchema,
  type: EstateTypeSchema,
  data: z.object({
    result: z.object({
      prefectureCode: z.string().min(1),
      prefectureName: z.string().min(1),
      type: z.string().min(1),
      years: z.array(
        z.object({
          year: EstateYearSchema,
          value: z.number().int().positive()
        })
      )
    })
  })
});

export type EstatePrefectureCode = z.infer<typeof EstatePrefectureCodeSchema>;
export type EstateType = z.infer<typeof EstateTypeSchema>;
export type EstateYear = z.infer<typeof EstateYearSchema>;
export type Estate = Readonly<z.infer<typeof EstateSchema>>;
export type EstateSearchCondition = Readonly<{
  prefectureCode?: EstatePrefectureCode;
  type?: EstateType;
  year?: EstateYear;
}>;

export const Estate = {
  SCHEMA: EstateSchema,

  PrefectureCode: {
    SCHEMA: EstatePrefectureCodeSchema,

    parse(value: unknown): Either<EstateError, EstatePrefectureCode> {
      try {
        return right(EstatePrefectureCodeSchema.parse(value));
      }
      catch (e: unknown) {
        if (e instanceof ZodError) {
          return left(createEstateError('VALIDATION_ERROR', e.message));
        }

        throw e;
      }
    }
  },

  Type: {
    SCHEMA: EstateTypeSchema,

    parse(value: unknown): Either<EstateError, EstateType> {
      try {
        return right(EstateTypeSchema.parse(value));
      }
      catch (e: unknown) {
        if (e instanceof ZodError) {
          return left(createEstateError('VALIDATION_ERROR', e.message));
        }

        throw e;
      }
    }
  },

  Year: {
    SCHEMA: EstateYearSchema,

    parse(value: unknown): Either<EstateError, EstateYear> {
      try {
        return right(EstateYearSchema.parse(value));
      }
      catch (e: unknown) {
        if (e instanceof ZodError) {
          return left(createEstateError('VALIDATION_ERROR', e.message));
        }

        throw e;
      }
    }
  },

  matches(estate: Estate, cond: EstateSearchCondition): boolean {
    if (typeof cond.prefectureCode !== 'undefined') {
      if (estate.prefectureCode !== cond.prefectureCode || estate.data.result.prefectureCode !== `${cond.prefectureCode}`) {
        return false;
      }
    }
    if (typeof cond.type !== 'undefined') {
      if (estate.type !== cond.type || estate.data.result.type !== `${cond.type}`) {
        return false;
      }
    }
    if (typeof cond.year !== 'undefined') {
      if (estate.year !== cond.year) {
        return false;
      }

      const containsYear = estate.data.result.years.some(({ year }) => {
        return year === cond.year;
      });

      if (!containsYear) {
        return false;
      }
    }

    return true;
  },

  parse(value: unknown): Either<EstateError, Estate> {
    try {
      return right(EstateSchema.parse(value));
    }
    catch (e: unknown) {
      if (e instanceof ZodError) {
        return left(createEstateError('VALIDATION_ERROR', e.message));
      }

      throw e;
    }
  }
} as const;
