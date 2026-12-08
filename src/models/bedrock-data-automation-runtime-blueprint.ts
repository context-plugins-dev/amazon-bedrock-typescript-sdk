import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stageSchema, type Stage } from "./stage.js";

export type BedrockDataAutomationRuntimeBlueprint = {
  /** Arn of blueprint. */
  blueprintArn: string;
  /** Version of blueprint. */
  version?: string;
  /** Stage of blueprint. */
  stage?: Stage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockDataAutomationRuntimeBlueprintSchema: Schema<BedrockDataAutomationRuntimeBlueprint> =
  s.object<BedrockDataAutomationRuntimeBlueprint>(
    {
      blueprintArn: s.string(),
      version: s.optional(s.string()),
      stage: s.optional(s.lazy(() => stageSchema)),
    },
    { additionalProperties: s.json() },
  );
