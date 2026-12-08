import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stageSchema, type Stage } from "./stage.js";

export type BlueprintOptimizationObject = {
  /** Arn of blueprint. */
  blueprintArn: string;
  /** Stage of blueprint. */
  stage?: Stage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blueprintOptimizationObjectSchema: Schema<BlueprintOptimizationObject> =
  s.object<BlueprintOptimizationObject>(
    {
      blueprintArn: s.string(),
      stage: s.optional(s.lazy(() => stageSchema)),
    },
    { additionalProperties: s.json() },
  );
