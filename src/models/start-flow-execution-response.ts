import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartFlowExecutionResponse = {
  /** The Amazon Resource Name (ARN) that uniquely identifies the flow execution. */
  executionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startFlowExecutionResponseSchema: Schema<StartFlowExecutionResponse> =
  s.object<StartFlowExecutionResponse>(
    {
      executionArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
