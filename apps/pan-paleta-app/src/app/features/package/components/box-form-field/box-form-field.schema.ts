import { required, type SchemaPathTree } from '@angular/forms/signals';
import type { Package } from '../../../../common/types';
import { randomHexColor } from '../../../../common/utils';
import {
  paramsFormFieldInitialValue,
  paramsFormFieldSchema,
} from '../params-form-field/params-form-field.schema';

export const boxFormFieldInitialValue: Package.BoxData = {
  name: 'some box',
  description: 'some description',
  color: randomHexColor(),
  params: paramsFormFieldInitialValue,
};

const errorData = { message: 'Field is required' };

export const boxFormFieldSchema = (path: SchemaPathTree<Package.BoxData>) => {
  required(path.name, errorData);
  required(path.description, errorData);
  paramsFormFieldSchema(path.params);
};
