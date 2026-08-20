import { type SchemaPathTree, validate } from '@angular/forms/signals';
import type { Package } from '../../../../common/types';

const errorData = { kind: 'positiveNumber', message: 'Only positive number' };

export const paramsFormFieldInitialValue = {
  length: 0,
  height: 0,
  width: 0,
  weight: 0,
  amount: 1,
};

export const paramsFormFieldSchema = (path: SchemaPathTree<Package.Params>) => {
  validate(path.length, ({ valueOf }) => (valueOf(path.length) > 0 ? null : errorData));
  validate(path.height, ({ valueOf }) => (valueOf(path.height) > 0 ? null : errorData));
  validate(path.weight, ({ valueOf }) => (valueOf(path.weight) > 0 ? null : errorData));
  validate(path.width, ({ valueOf }) => (valueOf(path.width) > 0 ? null : errorData));
  validate(path.amount, ({ valueOf }) => {
    const value = valueOf(path.amount);
    return value > 0 && Number.isInteger(value)
      ? null
      : { kind: 'positiveNumber', message: 'Only positive integer number' };
  });
};
