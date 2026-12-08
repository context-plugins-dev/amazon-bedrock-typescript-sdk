import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldSchema, type Field } from "./field.js";

/** Exactly one member is set. */
export type InterceptorPayloadExclusionSelector = {
  /** The field to exclude from the interceptor input. */
  field?: Field;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const interceptorPayloadExclusionSelectorSchema: Schema<InterceptorPayloadExclusionSelector> =
  s.object<InterceptorPayloadExclusionSelector>(
    {
      field: s.optional(s.lazy(() => fieldSchema)),
    },
    { additionalProperties: s.json() },
  );
