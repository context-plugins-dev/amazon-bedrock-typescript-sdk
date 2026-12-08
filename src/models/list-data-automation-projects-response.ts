import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAutomationProjectSummarySchema,
  type DataAutomationProjectSummary,
} from "./data-automation-project-summary.js";

export type ListDataAutomationProjectsResponse = {
  projects: DataAutomationProjectSummary[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataAutomationProjectsResponseSchema: Schema<ListDataAutomationProjectsResponse> =
  s.object<ListDataAutomationProjectsResponse>(
    {
      projects: s.array(s.lazy(() => dataAutomationProjectSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
