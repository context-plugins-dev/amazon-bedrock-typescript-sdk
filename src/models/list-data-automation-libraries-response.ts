import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAutomationLibrarySummarySchema,
  type DataAutomationLibrarySummary,
} from "./data-automation-library-summary.js";

export type ListDataAutomationLibrariesResponse = {
  libraries?: DataAutomationLibrarySummary[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataAutomationLibrariesResponseSchema: Schema<ListDataAutomationLibrariesResponse> =
  s.object<ListDataAutomationLibrariesResponse>(
    {
      libraries: s.optional(s.array(s.lazy(() => dataAutomationLibrarySummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
