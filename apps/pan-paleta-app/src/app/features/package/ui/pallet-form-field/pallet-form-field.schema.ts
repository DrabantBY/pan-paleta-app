import {
  type ChildFieldContext,
  disabled,
  type SchemaPathTree,
  validate,
} from '@angular/forms/signals';
import { PALLET_TYPE } from '../../../../common/const';
import type { Package } from '../../../../common/types';
import { PALLET_SIZE } from '../../const';
import { paramsFormFieldSchema } from '../params-form-field/params-form-field.schema';

export const palletFormFieldInitialValue: Package.Pallet = {
  type: PALLET_TYPE.EUR,
  cargoHeight: 0,
  params: {
    ...PALLET_SIZE[PALLET_TYPE.EUR],
    amount: 1,
  },
};

const errorData = { kind: 'positiveNumber', message: 'Only positive number' };

const isNotOwn =
  ({ type }: SchemaPathTree<Package.Pallet>) =>
  ({ valueOf }: ChildFieldContext<number>) =>
    valueOf(type) !== PALLET_TYPE.OWN;

export const palletFormFieldSchema = (path: SchemaPathTree<Package.Pallet>) => {
  const whenIsNotOwn = isNotOwn(path);
  disabled(path.params.length, { when: whenIsNotOwn });
  disabled(path.params.height, { when: whenIsNotOwn });
  disabled(path.params.width, { when: whenIsNotOwn });
  disabled(path.params.weight, { when: whenIsNotOwn });
  validate(path.cargoHeight, ({ valueOf }) => (valueOf(path.cargoHeight) > 0 ? null : errorData));
  paramsFormFieldSchema(path.params);
};
