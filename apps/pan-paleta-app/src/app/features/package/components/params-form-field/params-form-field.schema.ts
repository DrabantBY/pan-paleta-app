import { disabled, type SchemaPathTree, validate } from '@angular/forms/signals';
import type { Package } from '../../../../common/types';

const errorData = { kind: 'positiveNumber', message: 'errorMessage.positiveNumber' };

export const paramsFormFieldSchema = (path: SchemaPathTree<Package.Params>) => {
  disabled(path.volume);
  validate(path.length, ({ valueOf }) => (valueOf(path.length) > 0 ? null : errorData));
  validate(path.height, ({ valueOf }) => (valueOf(path.height) > 0 ? null : errorData));
  validate(path.weight, ({ valueOf }) => (valueOf(path.weight) > 0 ? null : errorData));
  validate(path.width, ({ valueOf }) => (valueOf(path.width) > 0 ? null : errorData));
  validate(path.amount, ({ valueOf }) => {
    const value = valueOf(path.amount);
    return value > 0 && Number.isInteger(value)
      ? null
      : { kind: 'positiveNumber', message: 'errorMessage.integerNumber' };
  });
};
