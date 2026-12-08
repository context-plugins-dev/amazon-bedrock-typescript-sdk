import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomModelUnits = {
  /** The number of custom model units used to host a model copy. */
  customModelUnitsPerModelCopy?: number;
  /**
   * The version of the custom model unit. Use to determine the billing rate for the custom model
   * unit.
   */
  customModelUnitsVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customModelUnitsSchema: Schema<CustomModelUnits> = s.object<CustomModelUnits>(
  {
    customModelUnitsPerModelCopy: s.optional(s.int()),
    customModelUnitsVersion: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
