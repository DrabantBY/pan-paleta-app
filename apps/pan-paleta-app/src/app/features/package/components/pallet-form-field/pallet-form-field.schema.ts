import {
  type ChildFieldContext,
  disabled,
  type SchemaPathTree,
  validate,
} from '@angular/forms/signals';
import { PALLET_TYPE } from '../../../../common/const';
import type { Package } from '../../../../common/types';
import { paramsFormFieldSchema } from '../params-form-field/params-form-field.schema';

const errorData = { kind: 'positiveNumber', message: 'errorMessage.positiveNumber' };

const isNotOwn =
  ({ type }: SchemaPathTree<Package.PalletData>) =>
  ({ valueOf }: ChildFieldContext<number>) =>
    valueOf(type) !== PALLET_TYPE.OWN;

export const palletFormFieldSchema = (path: SchemaPathTree<Package.PalletData>) => {
  const whenIsNotOwn = isNotOwn(path);
  disabled(path.params.amount);
  disabled(path.params.length, { when: whenIsNotOwn });
  disabled(path.params.height, { when: whenIsNotOwn });
  disabled(path.params.width, { when: whenIsNotOwn });
  validate(path.cargoHeight, ({ valueOf }) => (valueOf(path.cargoHeight) > 0 ? null : errorData));
  paramsFormFieldSchema(path.params);
};
