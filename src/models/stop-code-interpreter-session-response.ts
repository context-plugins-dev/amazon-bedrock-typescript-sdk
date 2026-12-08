import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopCodeInterpreterSessionResponse = {
  /** The identifier of the code interpreter. */
  codeInterpreterIdentifier: string;
  /** The identifier of the code interpreter session. */
  sessionId: string;
  /** The timestamp when the code interpreter session was last updated. */
  lastUpdatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopCodeInterpreterSessionResponseSchema: Schema<StopCodeInterpreterSessionResponse> =
  s.object<StopCodeInterpreterSessionResponse>(
    {
      codeInterpreterIdentifier: s.string(),
      sessionId: s.string(),
      lastUpdatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
