import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";
import { samplingConfigSchema, type SamplingConfig } from "./sampling-config.js";
import { sessionConfigSchema, type SessionConfig } from "./session-config.js";

export type Rule = {
  samplingConfig: SamplingConfig;
  /**
   * The list of filters that determine which agent traces should be included in the evaluation
   * based on trace properties.
   */
  filters?: Filter[];
  sessionConfig?: SessionConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleSchema: Schema<Rule> = s.object<Rule>(
  {
    samplingConfig: samplingConfigSchema,
    filters: s.optional(s.array(s.lazy(() => filterSchema))),
    sessionConfig: s.optional(s.lazy(() => sessionConfigSchema)),
  },
  { additionalProperties: s.json() },
);
