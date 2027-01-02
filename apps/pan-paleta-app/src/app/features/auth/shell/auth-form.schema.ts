import { required, type SchemaPathTree } from '@angular/forms/signals';
import { FORM_FIELD_ERROR } from '@app/common/const';
import type { User } from '@app/common/types';

export const authFormSchema = (path: SchemaPathTree<User.AuthDto>) => {
  required(path.password, FORM_FIELD_ERROR.REQUIRED_FIELD);
  required(path.email, FORM_FIELD_ERROR.REQUIRED_FIELD);
};
