import { Estate } from '../Estate.js';

describe('Estate', () => {
  describe('matches', () => {
    it('should be true', () => {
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

      expect(Estate.matches(estate, 11, 2, 2015)).toBe(true);
    });
  });
});
