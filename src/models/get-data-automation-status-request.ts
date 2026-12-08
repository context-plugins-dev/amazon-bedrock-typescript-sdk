import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDataAutomationStatusRequest = {
  /** Invocation arn. */
  invocationArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDataAutomationStatusRequestSchema: Schema<GetDataAutomationStatusRequest> =
  s.object<GetDataAutomationStatusRequest>(
    {
      invocationArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
