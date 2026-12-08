import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OnlineEvaluationTraceConfig = {
  /** The ARN of the online evaluation configuration to reuse sessions from. */
  onlineEvaluationConfigArn: string;
  /**
   * The start time of the time range. Only sessions evaluated at or after this timestamp are
   * included.
   */
  startTime: string;
  /** The end time of the time range. Only sessions evaluated before this timestamp are included. */
  endTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const onlineEvaluationTraceConfigSchema: Schema<OnlineEvaluationTraceConfig> =
  s.object<OnlineEvaluationTraceConfig>(
    {
      onlineEvaluationConfigArn: s.string(),
      startTime: s.string(),
      endTime: s.string(),
    },
    { additionalProperties: s.json() },
  );
