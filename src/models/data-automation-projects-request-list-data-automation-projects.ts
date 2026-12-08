import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blueprintFilterSchema, type BlueprintFilter } from "./blueprint-filter.js";
import {
  dataAutomationLibraryFilterSchema,
  type DataAutomationLibraryFilter,
} from "./data-automation-library-filter.js";
import { projectStageFilterSchema, type ProjectStageFilter } from "./project-stage-filter.js";
import { resourceOwnerSchema, type ResourceOwner } from "./resource-owner.js";

export type DataAutomationProjectsRequestListDataAutomationProjects = {
  maxResults?: number;
  nextToken?: string;
  projectStageFilter?: ProjectStageFilter;
  blueprintFilter?: BlueprintFilter;
  resourceOwner?: ResourceOwner;
  libraryFilter?: DataAutomationLibraryFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAutomationProjectsRequestListDataAutomationProjectsSchema: Schema<DataAutomationProjectsRequestListDataAutomationProjects> =
  s.object<DataAutomationProjectsRequestListDataAutomationProjects>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      projectStageFilter: s.optional(s.lazy(() => projectStageFilterSchema)),
      blueprintFilter: s.optional(s.lazy(() => blueprintFilterSchema)),
      resourceOwner: s.optional(s.lazy(() => resourceOwnerSchema)),
      libraryFilter: s.optional(s.lazy(() => dataAutomationLibraryFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
