import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusTerminatedSchema, type StatusTerminated } from "./status-terminated.js";

export type CodeInterpreterSessionSummary = {
  /**
   * The unique identifier of the code interpreter associated with the session. This identifier
   * specifies which code interpreter environment is used for the session.
   */
  codeInterpreterIdentifier: string;
  /**
   * The unique identifier of the code interpreter session. This identifier is used in operations
   * that interact with the session.
   */
  sessionId: string;
  /** The name of the code interpreter session. This name helps identify and manage the session. */
  name?: string;
  /**
   * The current status of the code interpreter session. Possible values include ACTIVE, STOPPING,
   * and STOPPED.
   */
  status: StatusTerminated;
  /**
   * The timestamp when the code interpreter session was created. This value is in ISO 8601 format.
   */
  createdAt: Date;
  /**
   * The timestamp when the code interpreter session was last updated. This value is in ISO 8601
   * format.
   */
  lastUpdatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeInterpreterSessionSummarySchema: Schema<CodeInterpreterSessionSummary> =
  s.object<CodeInterpreterSessionSummary>(
    {
      codeInterpreterIdentifier: s.string(),
      sessionId: s.string(),
      name: s.optional(s.string()),
      status: statusTerminatedSchema,
      createdAt: s.dateTime(),
      lastUpdatedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
