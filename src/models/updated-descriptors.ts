import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { updatedDescriptorsUnionSchema, type UpdatedDescriptorsUnion } from "./updated-descriptors-union.js";

export type UpdatedDescriptors = {
  optionalValue?: UpdatedDescriptorsUnion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatedDescriptorsSchema: Schema<UpdatedDescriptors> = s.object<UpdatedDescriptors>(
  {
    optionalValue: s.optional(s.lazy(() => updatedDescriptorsUnionSchema)),
  },
  { additionalProperties: s.json() },
);
