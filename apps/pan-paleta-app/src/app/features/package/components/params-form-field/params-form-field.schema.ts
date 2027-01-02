import { disabled, type SchemaPathTree, validate } from '@angular/forms/signals';
import { FORM_FIELD_ERROR } from '@app/common/const';
import type { Package } from '@app/common/types';

export const paramsFormFieldSchema = (path: SchemaPathTree<Package.Params>) => {
  disabled(path.volume);
  validate(path.length, ({ valueOf }) =>
    valueOf(path.length) > 0 ? null : FORM_FIELD_ERROR.POSITIVE,
  );
  validate(path.height, ({ valueOf }) =>
    valueOf(path.height) > 0 ? null : FORM_FIELD_ERROR.POSITIVE,
  );
  validate(path.weight, ({ valueOf }) =>
    valueOf(path.weight) > 0 ? null : FORM_FIELD_ERROR.POSITIVE,
  );
  validate(path.width, ({ valueOf }) =>
    valueOf(path.width) > 0 ? null : FORM_FIELD_ERROR.POSITIVE,
  );
  validate(path.amount, ({ valueOf }) => {
    const value = valueOf(path.amount);
    return value > 0 && Number.isInteger(value) ? null : FORM_FIELD_ERROR.INTEGER;
  });
};
