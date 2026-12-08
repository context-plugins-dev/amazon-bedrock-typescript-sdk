import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NumericalScaleDefinition = {
  /**
   * The description that explains what this numerical rating represents and when it should be used.
   */
  definition: string;
  /** The numerical value for this rating scale option. */
  value: number;
  /** The label or name that describes this numerical rating option. */
  label: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const numericalScaleDefinitionSchema: Schema<NumericalScaleDefinition> =
  s.object<NumericalScaleDefinition>(
    {
      definition: s.string(),
      value: s.float64(),
      label: s.string(),
    },
    { additionalProperties: s.json() },
  );
