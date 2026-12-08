import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HarnessHookEventBridgeTarget = {
  /** The ARN of the Amazon EventBridge event bus to send hook events to. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessHookEventBridgeTargetSchema: Schema<HarnessHookEventBridgeTarget> =
  s.object<HarnessHookEventBridgeTarget>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
