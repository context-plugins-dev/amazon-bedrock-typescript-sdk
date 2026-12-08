import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blueprintSummarySchema, type BlueprintSummary } from "./blueprint-summary.js";

export type ListBlueprintsResponse = {
  blueprints: BlueprintSummary[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBlueprintsResponseSchema: Schema<ListBlueprintsResponse> = s.object<ListBlueprintsResponse>(
  {
    blueprints: s.array(s.lazy(() => blueprintSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
