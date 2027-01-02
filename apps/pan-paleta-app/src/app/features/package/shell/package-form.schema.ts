import {
  applyEach,
  minLength,
  type SchemaPathTree,
  type ValidationError,
  validateTree,
} from '@angular/forms/signals';
import { FORM_FIELD_ERROR } from '@app/common/const';
import type { Package } from '@app/common/types';
import { boxFormFieldSchema, palletFormFieldSchema } from '../components';

export const packageFormSchema = ({ pallet, boxes }: SchemaPathTree<Package.FormData>) => {
  palletFormFieldSchema(pallet);
  minLength(boxes, 1, FORM_FIELD_ERROR.MIN_ONE_BOX);
  applyEach(boxes, boxFormFieldSchema);
  validateTree(boxes, ({ value, fieldTree }) => {
    if (value().length < 2) return null;

    const colorsMap = new Map<string, number | null>();
    const errors: ValidationError.WithOptionalFieldTree[] = [];
    const addError = (index: number): void => {
      errors.push({
        ...FORM_FIELD_ERROR.DUPLICATE_COLOR,
        fieldTree: fieldTree[index].color,
      });
    };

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
