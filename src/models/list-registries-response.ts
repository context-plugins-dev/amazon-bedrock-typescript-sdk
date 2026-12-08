import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { registrySummarySchema, type RegistrySummary } from "./registry-summary.js";

export type ListRegistriesResponse = {
  /**
   * The list of registry summaries. For details about the fields in each summary, see the
   * RegistrySummary data type.
   */
  registries: RegistrySummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRegistriesResponseSchema: Schema<ListRegistriesResponse> = s.object<ListRegistriesResponse>(
  {
    registries: s.array(s.lazy(() => registrySummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
