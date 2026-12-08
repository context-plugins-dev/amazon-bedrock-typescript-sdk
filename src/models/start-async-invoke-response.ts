import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartAsyncInvokeResponse = {
  /** The ARN of the invocation. */
  invocationArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startAsyncInvokeResponseSchema: Schema<StartAsyncInvokeResponse> =
  s.object<StartAsyncInvokeResponse>(
    {
      invocationArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
