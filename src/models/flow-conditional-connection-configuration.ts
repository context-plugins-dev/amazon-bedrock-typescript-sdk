import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlowConditionalConnectionConfiguration = {
  /**
   * The condition that triggers this connection. For more information about how to write
   * conditions, see the Condition node type in the Node types topic in the Amazon Bedrock User
   * Guide.
   */
  condition: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowConditionalConnectionConfigurationSchema: Schema<FlowConditionalConnectionConfiguration> =
  s.object<FlowConditionalConnectionConfiguration>(
    {
      condition: s.string(),
    },
    { additionalProperties: s.json() },
  );
