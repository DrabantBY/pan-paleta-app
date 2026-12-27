import { required, type SchemaPathTree } from '@angular/forms/signals';
import type { Package } from '../../../../common/types';

import { paramsFormFieldSchema } from '../params-form-field/params-form-field.schema';

const errorData = { message: 'errorMessage.fieldRequired' };

export const boxFormFieldSchema = (path: SchemaPathTree<Package.BoxData>) => {
  required(path.name, errorData);
  required(path.description, errorData);
  paramsFormFieldSchema(path.params);
};
