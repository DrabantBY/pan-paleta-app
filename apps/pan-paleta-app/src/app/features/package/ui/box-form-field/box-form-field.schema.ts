import { required, type SchemaPathTree } from '@angular/forms/signals';
import { packageParamsSchema } from '../../schema';
import type { Package } from '../../types';

export const boxFormFieldInitialValue: Package.Box = {
  name: '',
  description: '',
  color: '#ae8882',
  length: 0,
  width: 0,
  height: 0,
  weight: 0,
  amount: 1,
};

const errorData = { message: 'Field is required' };

export const boxFormFieldSchema = (path: SchemaPathTree<Package.Box>) => {
  required(path.name, errorData);
  required(path.description, errorData);
  required(path.color, errorData);
  packageParamsSchema(path);
};
