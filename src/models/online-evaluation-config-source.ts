import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionFilterConfigSchema, type SessionFilterConfig } from "./session-filter-config.js";

export type OnlineEvaluationConfigSource = {
  /**
   * The Amazon Resource Name (ARN) of the online evaluation configuration to use as the session
   * source.
   */
  onlineEvaluationConfigArn: string;
  timeRange?: SessionFilterConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const onlineEvaluationConfigSourceSchema: Schema<OnlineEvaluationConfigSource> =
  s.object<OnlineEvaluationConfigSource>(
    {
      onlineEvaluationConfigArn: s.string(),
      timeRange: s.optional(s.lazy(() => sessionFilterConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
