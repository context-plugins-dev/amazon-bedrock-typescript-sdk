import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueryTransformationConfiguration = {
  /** The type of transformation to apply to the prompt. @default "QUERY_DECOMPOSITION" */
  type?: "QUERY_DECOMPOSITION";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryTransformationConfigurationSchema: Schema<QueryTransformationConfiguration> =
  s.object<QueryTransformationConfiguration>(
    {
      type: s.defaulted(s.literal("QUERY_DECOMPOSITION"), "QUERY_DECOMPOSITION"),
    },
    { additionalProperties: s.json() },
  );
