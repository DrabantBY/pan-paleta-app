import { required, type SchemaPathTree } from '@angular/forms/signals';
import { FORM_FIELD_ERROR } from '@app/common/const';
import type { Package } from '@app/common/types';
import { paramsFormFieldSchema } from '../params-form-field/params-form-field.schema';

export const boxFormFieldSchema = (path: SchemaPathTree<Package.BoxData>) => {
  required(path.name, FORM_FIELD_ERROR.REQUIRED_FIELD);
  required(path.description, FORM_FIELD_ERROR.REQUIRED_FIELD);
  paramsFormFieldSchema(path.params);
};
