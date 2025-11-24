import { Estate } from '../Estate.js';

describe('Estate', () => {
  describe('matches', () => {
    it('should return true for matching estate data', () => {
      const estate = {
        year: 2015,
        prefectureCode: 11,
        type: 2,
        data: {
          result: {
            prefectureCode: '11',
            prefectureName: '埼玉県',
            type: '2',
            years: [
              {
                year: 2015,
                value: 152541
              }
            ]
          }
        }
      } satisfies Estate;

      expect(
        Estate.matches(estate, {
          prefectureCode: 11,
          type: 2,
          year: 2015
        })
      ).toBe(true);
    });

    it('should return false for non-matching year', () => {
      const estate = {
        year: 2015,
        prefectureCode: 11,
        type: 2,
        data: {
          result: {
            prefectureCode: '11',
            prefectureName: '埼玉県',
            type: '2',
            years: [
              {
                year: 2015,
                value: 152541
              }
            ]
          }
        }
      } satisfies Estate;

      expect(
        Estate.matches(estate, {
          prefectureCode: 11,
          type: 2,
          year: 2020
        })
      ).toBe(false);
    });

    it('should return false for non-matching prefecture code', () => {
      const estate = {
        year: 2015,
        prefectureCode: 11,
        type: 2,
        data: {
          result: {
            prefectureCode: '11',
            prefectureName: '埼玉県',
            type: '2',
            years: [
              {
                year: 2015,
                value: 152541
              }
            ]
          }
        }
      } satisfies Estate;

      expect(
        Estate.matches(estate, {
          prefectureCode: 12,
          type: 2,
          year: 2015
        })
      ).toBe(false);
    });

    it('should return false for non-matching type', () => {
      const estate = {
        year: 2015,
        prefectureCode: 11,
        type: 2,
        data: {
          result: {
            prefectureCode: '11',
            prefectureName: '埼玉県',
            type: '2',
            years: [
              {
                year: 2015,
                value: 152541
              }
            ]
          }
        }
      } satisfies Estate;

      expect(
        Estate.matches(estate, {
          prefectureCode: 11,
          type: 1,
          year: 2015
        })
      ).toBe(false);
    });
  });
});
