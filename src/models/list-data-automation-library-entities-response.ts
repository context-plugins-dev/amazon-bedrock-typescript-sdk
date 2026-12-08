import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAutomationLibraryEntitySummarySchema,
  type DataAutomationLibraryEntitySummary,
} from "./data-automation-library-entity-summary.js";

export type ListDataAutomationLibraryEntitiesResponse = {
  /** List of entities */
  entities?: DataAutomationLibraryEntitySummary[];
  /** Pagination token for retrieving the next set of results */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataAutomationLibraryEntitiesResponseSchema: Schema<ListDataAutomationLibraryEntitiesResponse> =
  s.object<ListDataAutomationLibraryEntitiesResponse>(
    {
      entities: s.optional(s.array(s.lazy(() => dataAutomationLibraryEntitySummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
