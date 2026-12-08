import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actorSummarySchema, type ActorSummary } from "./actor-summary.js";

export type ListActorsOutput = {
  /** The list of actor summaries. */
  actorSummaries: ActorSummary[];
  /**
   * The token to use in a subsequent request to get the next set of results. This value is null
   * when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listActorsOutputSchema: Schema<ListActorsOutput> = s.object<ListActorsOutput>(
  {
    actorSummaries: s.array(s.lazy(() => actorSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
