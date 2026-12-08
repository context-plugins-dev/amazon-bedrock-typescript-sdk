import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  patternObjectFilterConfigurationSchema,
  type PatternObjectFilterConfiguration,
} from "./pattern-object-filter-configuration.js";

export type CrawlFilterConfiguration = {
  /**
   * The type of filtering that you want to apply to certain objects or content of the data source.
   * For example, the PATTERN type is regular expression patterns you can apply to filter your
   * content.
   *
   * @default "PATTERN"
   */
  type?: "PATTERN";
  patternObjectFilter?: PatternObjectFilterConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crawlFilterConfigurationSchema: Schema<CrawlFilterConfiguration> =
  s.object<CrawlFilterConfiguration>(
    {
      type: s.defaulted(s.literal("PATTERN"), "PATTERN"),
      patternObjectFilter: s.optional(s.lazy(() => patternObjectFilterConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
