import { required, type SchemaPathTree } from '@angular/forms/signals';
import { packageParamsSchema } from '../../schema';
import type { Package } from '../../types';

export const boxFormFieldInitialValue: Package.Box = {
  color: 'brown',
  length: 0,
  width: 0,
  height: 0,
  weight: 0,
  amount: 1,
};

export const boxFormFieldSchema = (path: SchemaPathTree<Package.Box>) => {
  required(path.color, { message: 'Field is required' });
  packageParamsSchema(path);
};
