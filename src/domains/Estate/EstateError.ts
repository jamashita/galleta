type Detail = 'VALIDATION_ERROR';

export type EstateError = Readonly<{
  error: 'EstateError';
  detail: Detail;
  message: string;
}>;

export const createEstateError = (detail: Detail, message: string): EstateError => {
  return {
    error: 'EstateError',
    detail,
    message
  };
};
