import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CategoricalScaleDefinition = {
  /**
   * The description that explains what this categorical rating represents and when it should be
   * used.
   */
  definition: string;
  /** The label or name of this categorical rating option. */
  label: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const categoricalScaleDefinitionSchema: Schema<CategoricalScaleDefinition> =
  s.object<CategoricalScaleDefinition>(
    {
      definition: s.string(),
      label: s.string(),
    },
    { additionalProperties: s.json() },
  );
