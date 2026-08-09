import { applyEach, type SchemaPathTree } from '@angular/forms/signals';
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
  applyEach(boxes, boxFormFieldSchema);
};
