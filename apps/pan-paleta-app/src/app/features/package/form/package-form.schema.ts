import {
  applyEach,
  minLength,
  type SchemaPathTree,
  type ValidationError,
  validateTree,
} from '@angular/forms/signals';
import type { Package } from '../../../common/types';
import { boxFormFieldSchema, palletFormFieldSchema } from '../components';

export const packageFormSchema = ({ pallet, boxes }: SchemaPathTree<Package.FormData>) => {
  palletFormFieldSchema(pallet);
  minLength(boxes, 1, { message: 'At least one box is required' });
  applyEach(boxes, boxFormFieldSchema);
  validateTree(boxes, ({ value, fieldTree }) => {

    if (value().length < 2) return null;

    const colorsMap = new Map<string, number | null>();
    const errors: ValidationError.WithOptionalFieldTree[] = [];
    const addError = (index: number): void => {
      errors.push({
        kind: 'duplicate',
        message: 'Color is already used',
        fieldTree: fieldTree[index].color,
      });
    }

    value().forEach(({ color }, index) => {
      const colorIndex = colorsMap.get(color);

      if (colorIndex === undefined) {
        colorsMap.set(color, index);
        return;
      }

      if (colorIndex !== null) {
        addError(colorIndex);
        colorsMap.set(color, null);
      }

      addError(index);
    });

    return errors;
  });
};
