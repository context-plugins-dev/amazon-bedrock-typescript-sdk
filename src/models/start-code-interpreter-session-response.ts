import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartCodeInterpreterSessionResponse = {
  /** The identifier of the code interpreter. */
  codeInterpreterIdentifier: string;
  /** The unique identifier of the created code interpreter session. */
  sessionId: string;
  /** The time at which the code interpreter session was created. */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startCodeInterpreterSessionResponseSchema: Schema<StartCodeInterpreterSessionResponse> =
  s.object<StartCodeInterpreterSessionResponse>(
    {
      codeInterpreterIdentifier: s.string(),
      sessionId: s.string(),
      createdAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
