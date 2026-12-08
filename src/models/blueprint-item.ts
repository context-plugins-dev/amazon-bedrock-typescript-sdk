import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blueprintStageSchema, type BlueprintStage } from "./blueprint-stage.js";

export type BlueprintItem = {
  blueprintArn: string;
  blueprintVersion?: string;
  blueprintStage?: BlueprintStage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blueprintItemSchema: Schema<BlueprintItem> = s.object<BlueprintItem>(
  {
    blueprintArn: s.string(),
    blueprintVersion: s.optional(s.string()),
    blueprintStage: s.optional(s.lazy(() => blueprintStageSchema)),
  },
  { additionalProperties: s.json() },
);
