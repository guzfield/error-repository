import ErrorRepository from '../errorRepository';

describe('ErrorRepository', () => {
  let repo;

  beforeEach(() => {
    repo = new ErrorRepository();
    repo.addError(400, 'Bad Request');
    repo.addError(404, 'Not Found');
    repo.addError(500, 'Internal Server Error');
  });

  test('should return description for known code', () => {
    expect(repo.translate(404)).toBe('Not Found');
  });

  test('should return description for another known code', () => {
    expect(repo.translate(400)).toBe('Bad Request');
  });

  test('should return description for third known code', () => {
    expect(repo.translate(500)).toBe('Internal Server Error');
  });

  test('should return Unknown error for unknown code', () => {
    expect(repo.translate(403)).toBe('Unknown error');
  });

  test('should return Unknown error for non-existent code', () => {
    expect(repo.translate(999)).toBe('Unknown error');
  });
});