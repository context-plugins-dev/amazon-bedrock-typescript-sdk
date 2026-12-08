import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopRuntimeSessionResponse = {
  /** The ID of the session that you requested to stop. */
  runtimeSessionId?: string;
  /** The status code of the request to stop the session. */
  statusCode?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopRuntimeSessionResponseSchema: Schema<StopRuntimeSessionResponse> =
  s.object<StopRuntimeSessionResponse>(
    {
      runtimeSessionId: s.optional(s.string()),
      statusCode: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
