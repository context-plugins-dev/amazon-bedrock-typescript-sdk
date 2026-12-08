import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  harnessHookEventBridgeTargetSchema,
  type HarnessHookEventBridgeTarget,
} from "./harness-hook-event-bridge-target.js";
import { harnessHookLambdaTargetSchema, type HarnessHookLambdaTarget } from "./harness-hook-lambda-target.js";
import { harnessHookSnsTargetSchema, type HarnessHookSnsTarget } from "./harness-hook-sns-target.js";

/** Exactly one member is set. */
export type HarnessHookTarget = {
  lambda?: HarnessHookLambdaTarget;
  sns?: HarnessHookSnsTarget;
  eventBridge?: HarnessHookEventBridgeTarget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessHookTargetSchema: Schema<HarnessHookTarget> = s.object<HarnessHookTarget>(
  {
    lambda: s.optional(s.lazy(() => harnessHookLambdaTargetSchema)),
    sns: s.optional(s.lazy(() => harnessHookSnsTargetSchema)),
    eventBridge: s.optional(s.lazy(() => harnessHookEventBridgeTargetSchema)),
  },
  { additionalProperties: s.json() },
);
