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

    it('should return false for non-matching type: year', () => {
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

    // 特定のパラメターを欠くと無視される
    it('should ignore missing parameters in condition', () => {
      const estate1 = {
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
      const estate2 = {
        year: 2018,
        prefectureCode: 11,
        type: 2,
        data: {
          result: {
            prefectureCode: '11',
            prefectureName: '埼玉県',
            type: '2',
            years: [
              {
                year: 2018,
                value: 152541
              }
            ]
          }
        }
      } satisfies Estate;

      expect(
        Estate.matches(estate1, {
          prefectureCode: 11,
          type: 2
        })
      ).toBe(true);
      expect(
        Estate.matches(estate2, {
          prefectureCode: 11,
          type: 2
        })
      ).toBe(true);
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

    it('should ignore missing parameters in condition: year', () => {
      const estate1 = {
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
      const estate2 = {
        year: 2018,
        prefectureCode: 11,
        type: 2,
        data: {
          result: {
            prefectureCode: '11',
            prefectureName: '埼玉県',
            type: '2',
            years: [
              {
                year: 2018,
                value: 152541
              }
            ]
          }
        }
      } satisfies Estate;

      expect(
        Estate.matches(estate1, {
          prefectureCode: 11,
          type: 2
        })
      ).toBe(true);
      expect(
        Estate.matches(estate2, {
          prefectureCode: 11,
          type: 2
        })
      ).toBe(true);
    });

    it('should ignore missing parameters in condition: type', () => {
      const estate1 = {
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
      const estate2 = {
        year: 2015,
        prefectureCode: 11,
        type: 1,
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
        Estate.matches(estate1, {
          prefectureCode: 11,
          year: 2015
        })
      ).toBe(true);
      expect(
        Estate.matches(estate2, {
          prefectureCode: 11,
          year: 2015
        })
      ).toBe(true);
    });

    it('should ignore missing parameters in condition: prefectureCode', () => {
      const estate1 = {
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
      const estate2 = {
        year: 2015,
        prefectureCode: 12,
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
        Estate.matches(estate1, {
          type: 2,
          year: 2015
        })
      ).toBe(true);
      expect(
        Estate.matches(estate2, {
          type: 2,
          year: 2015
        })
      ).toBe(true);
    });
  });
});
