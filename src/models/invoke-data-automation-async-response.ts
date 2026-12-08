import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvokeDataAutomationAsyncResponse = {
  /** ARN of the automation job */
  invocationArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeDataAutomationAsyncResponseSchema: Schema<InvokeDataAutomationAsyncResponse> =
  s.object<InvokeDataAutomationAsyncResponse>(
    {
      invocationArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
