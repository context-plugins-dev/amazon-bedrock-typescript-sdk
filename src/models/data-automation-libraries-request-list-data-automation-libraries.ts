import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAutomationProjectFilterSchema,
  type DataAutomationProjectFilter,
} from "./data-automation-project-filter.js";

export type DataAutomationLibrariesRequestListDataAutomationLibraries = {
  maxResults?: number;
  nextToken?: string;
  projectFilter?: DataAutomationProjectFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAutomationLibrariesRequestListDataAutomationLibrariesSchema: Schema<DataAutomationLibrariesRequestListDataAutomationLibraries> =
  s.object<DataAutomationLibrariesRequestListDataAutomationLibraries>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      projectFilter: s.optional(s.lazy(() => dataAutomationProjectFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
