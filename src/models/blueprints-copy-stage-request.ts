import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceStageSchema, type SourceStage } from "./source-stage.js";
import { targetStageSchema, type TargetStage } from "./target-stage.js";

export type BlueprintsCopyStageRequest = {
  /** Source stage to copy from */
  sourceStage: SourceStage;
  /** Target stage to copy to */
  targetStage: TargetStage;
  /** Client token for idempotency */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blueprintsCopyStageRequestSchema: Schema<BlueprintsCopyStageRequest> =
  s.object<BlueprintsCopyStageRequest>(
    {
      sourceStage: sourceStageSchema,
      targetStage: targetStageSchema,
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
