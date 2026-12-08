import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blueprintStageSchema, type BlueprintStage } from "./blueprint-stage.js";

export type BlueprintSummary = {
  blueprintArn: string;
  blueprintVersion?: string;
  blueprintStage?: BlueprintStage;
  blueprintName?: string;
  creationTime: Date;
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blueprintSummarySchema: Schema<BlueprintSummary> = s.object<BlueprintSummary>(
  {
    blueprintArn: s.string(),
    blueprintVersion: s.optional(s.string()),
    blueprintStage: s.optional(s.lazy(() => blueprintStageSchema)),
    blueprintName: s.optional(s.string()),
    creationTime: s.dateTime(),
    lastModifiedTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
