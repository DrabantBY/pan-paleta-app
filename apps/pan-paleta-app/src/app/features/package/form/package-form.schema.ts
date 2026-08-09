import { applyEach, minLength, type SchemaPathTree } from '@angular/forms/signals';
import type { Package } from '../types';
import {
  boxFormFieldInitialValue,
  boxFormFieldSchema,
  palletFormFieldInitialValue,
  palletFormFieldSchema,
} from '../ui';

export const packageFormInitialValue = {
  name: '',
  description: '',
  boxes: [{ ...boxFormFieldInitialValue }],
  pallet: palletFormFieldInitialValue,
};

export const packageFormSchema = ({ pallet, boxes }: SchemaPathTree<Package.FormData>) => {
  palletFormFieldSchema(pallet);
  minLength(boxes, 1, { message: 'At least one box is required' });
  applyEach(boxes, boxFormFieldSchema);
};
