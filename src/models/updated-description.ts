import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdatedDescription = {
  /**
   * Represents an optional value that is used to update the human-readable description of the
   * resource. If not specified, it will clear the current description of the resource.
   */
  optionalValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatedDescriptionSchema: Schema<UpdatedDescription> = s.object<UpdatedDescription>(
  {
    optionalValue: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
