import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { orchestrationExecutorSchema, type OrchestrationExecutor } from "./orchestration-executor.js";

export type CustomOrchestration = {
  /** Exactly one member is set. */
  executor?: OrchestrationExecutor;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customOrchestrationSchema: Schema<CustomOrchestration> = s.object<CustomOrchestration>(
  {
    executor: s.optional(s.lazy(() => orchestrationExecutorSchema)),
  },
  { additionalProperties: s.json() },
);
