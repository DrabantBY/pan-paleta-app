import { type ChildFieldContext, disabled, type SchemaPathTree } from '@angular/forms/signals';
import { PALLET_SIZE, PALLET_TYPE } from '../../const';
import type { Package } from '../../types';
import { paramsFormFieldSchema } from '../params-form-field/params-form-field.schema';

export const palletFormFieldInitialValue: Package.Pallet = {
  type: PALLET_TYPE.EUR,
  params: {
    ...PALLET_SIZE[PALLET_TYPE.EUR],
    amount: 1,
  },
};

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
  paramsFormFieldSchema(path.params);
};
