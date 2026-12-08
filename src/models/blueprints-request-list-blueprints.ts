import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blueprintStageFilterSchema, type BlueprintStageFilter } from "./blueprint-stage-filter.js";
import {
  dataAutomationProjectFilterSchema,
  type DataAutomationProjectFilter,
} from "./data-automation-project-filter.js";
import { resourceOwnerSchema, type ResourceOwner } from "./resource-owner.js";

export type BlueprintsRequestListBlueprints = {
  blueprintArn?: string;
  resourceOwner?: ResourceOwner;
  blueprintStageFilter?: BlueprintStageFilter;
  maxResults?: number;
  nextToken?: string;
  projectFilter?: DataAutomationProjectFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blueprintsRequestListBlueprintsSchema: Schema<BlueprintsRequestListBlueprints> =
  s.object<BlueprintsRequestListBlueprints>(
    {
      blueprintArn: s.optional(s.string()),
      resourceOwner: s.optional(s.lazy(() => resourceOwnerSchema)),
      blueprintStageFilter: s.optional(s.lazy(() => blueprintStageFilterSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      projectFilter: s.optional(s.lazy(() => dataAutomationProjectFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
