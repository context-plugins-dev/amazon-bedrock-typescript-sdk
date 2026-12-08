import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blueprintStageSchema, type BlueprintStage } from "./blueprint-stage.js";

export type BlueprintFilter = {
  blueprintArn: string;
  blueprintVersion?: string;
  blueprintStage?: BlueprintStage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blueprintFilterSchema: Schema<BlueprintFilter> = s.object<BlueprintFilter>(
  {
    blueprintArn: s.string(),
    blueprintVersion: s.optional(s.string()),
    blueprintStage: s.optional(s.lazy(() => blueprintStageSchema)),
  },
  { additionalProperties: s.json() },
);
