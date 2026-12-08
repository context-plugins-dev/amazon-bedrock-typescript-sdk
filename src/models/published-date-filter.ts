import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PublishedDateFilter = {
  /** The earliest publication time of the results, inclusive. */
  publishedAfter?: Date;
  /**
   * The latest publication time of the results, inclusive. A date without a time, such as one
   * passed to the AWS CLI, means midnight UTC. To include a whole day, use the last second of that
   * day, for example 2026-01-31T23:59:59Z.
   */
  publishedBefore?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publishedDateFilterSchema: Schema<PublishedDateFilter> = s.object<PublishedDateFilter>(
  {
    publishedAfter: s.optional(s.dateTime()),
    publishedBefore: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
