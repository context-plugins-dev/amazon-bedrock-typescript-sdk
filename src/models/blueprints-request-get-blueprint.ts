import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  blueprintStageBlueprintsRequestSchema,
  type BlueprintStageBlueprintsRequest,
} from "./blueprint-stage-blueprints-request.js";

export type BlueprintsRequestGetBlueprint = {
  /** Optional field to get a specific Blueprint version */
  blueprintVersion?: string;
  /** Optional field to get a specific Blueprint stage */
  blueprintStage?: BlueprintStageBlueprintsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blueprintsRequestGetBlueprintSchema: Schema<BlueprintsRequestGetBlueprint> =
  s.object<BlueprintsRequestGetBlueprint>(
    {
      blueprintVersion: s.optional(s.string()),
      blueprintStage: s.optional(s.lazy(() => blueprintStageBlueprintsRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
