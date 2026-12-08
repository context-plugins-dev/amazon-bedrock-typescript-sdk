import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlowDataConnectionConfiguration = {
  /** The name of the output in the source node that the connection begins from. */
  sourceOutput: string;
  /** The name of the input in the target node that the connection ends at. */
  targetInput: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowDataConnectionConfigurationSchema: Schema<FlowDataConnectionConfiguration> =
  s.object<FlowDataConnectionConfiguration>(
    {
      sourceOutput: s.string(),
      targetInput: s.string(),
    },
    { additionalProperties: s.json() },
  );
