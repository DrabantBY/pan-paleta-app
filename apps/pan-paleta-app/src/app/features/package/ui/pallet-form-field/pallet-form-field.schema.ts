import { type ChildFieldContext, disabled, type SchemaPathTree } from '@angular/forms/signals';
import { PALLET_SIZE, PALLET_TYPE } from '../../const';
import { packageParamsSchema } from '../../schema';
import type { Package } from '../../types';

export const palletFormFieldInitialValue: Package.Pallet = {
  ...PALLET_SIZE[PALLET_TYPE.EUR],
  type: PALLET_TYPE.EUR,
  amount: 1,
};

const isNotOwn =
  ({ type }: SchemaPathTree<Package.Pallet>) =>
  ({ valueOf }: ChildFieldContext<number>) =>
    valueOf(type) !== PALLET_TYPE.OWN;

export const palletFormFieldSchema = (path: SchemaPathTree<Package.Pallet>) => {
  const whenIsNotOwn = isNotOwn(path);
  disabled(path.length, { when: whenIsNotOwn });
  disabled(path.height, { when: whenIsNotOwn });
  disabled(path.width, { when: whenIsNotOwn });
  disabled(path.weight, { when: whenIsNotOwn });
  packageParamsSchema(path);
};
