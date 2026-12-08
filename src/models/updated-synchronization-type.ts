import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { optionalValueSchema, type OptionalValue } from "./optional-value.js";

export type UpdatedSynchronizationType = {
  /** The updated synchronization type value. */
  optionalValue?: OptionalValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatedSynchronizationTypeSchema: Schema<UpdatedSynchronizationType> =
  s.object<UpdatedSynchronizationType>(
    {
      optionalValue: s.optional(s.lazy(() => optionalValueSchema)),
    },
    { additionalProperties: s.json() },
  );
