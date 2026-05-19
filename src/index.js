import ErrorRepository from './errorRepository';

const repo = new ErrorRepository();
repo.addError(404, 'Not Found');
console.log(repo.translate(404));