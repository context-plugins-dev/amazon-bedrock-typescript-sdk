import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { versionFilterSchema, type VersionFilter } from "./version-filter.js";

export type ConfigurationBundlesVersionsRequest = {
  filter?: VersionFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationBundlesVersionsRequestSchema: Schema<ConfigurationBundlesVersionsRequest> =
  s.object<ConfigurationBundlesVersionsRequest>(
    {
      filter: s.optional(s.lazy(() => versionFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
