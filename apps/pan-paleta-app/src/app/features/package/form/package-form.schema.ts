import {
  applyEach,
  minLength,
  type SchemaPathTree,
  type ValidationError,
  validateTree,
} from '@angular/forms/signals';
import type { Package } from '../../../common/types';
import {
  boxFormFieldInitialValue,
  boxFormFieldSchema,
  palletFormFieldInitialValue,
  palletFormFieldSchema,
} from '../components';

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
  validateTree(boxes, (ctx) => {
    const errors: ValidationError.WithOptionalFieldTree[] = [];

    const colorsMap = new Map<string, number[]>();

    ctx.value().forEach(({ color }, i) => {
      const indexList = colorsMap.get(color);
      if (indexList) indexList.push(i);
      else colorsMap.set(color, [i]);
    });

    for (const indexList of colorsMap.values()) {
      if (indexList.length > 1) {
        for (const index of indexList) {
          errors.push({
            kind: 'duplicate',
            message: 'Color is already used',
            fieldTree: ctx.fieldTree[index].color,
          });
        }
      }
    }

    return errors;
  });
};
