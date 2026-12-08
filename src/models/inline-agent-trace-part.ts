import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { callerSchema, type Caller } from "./caller.js";
import { traceSchema, type Trace } from "./trace.js";

export type InlineAgentTracePart = {
  /** The unique identifier of the session with the agent. */
  sessionId?: string;
  /** Exactly one member is set. */
  trace?: Trace;
  /** The caller chain for the trace part. */
  callerChain?: Caller[];
  /** The time that trace occurred. */
  eventTime?: Date;
  /** The collaborator name for the trace part. */
  collaboratorName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inlineAgentTracePartSchema: Schema<InlineAgentTracePart> = s.object<InlineAgentTracePart>(
  {
    sessionId: s.optional(s.string()),
    trace: s.optional(s.lazy(() => traceSchema)),
    callerChain: s.optional(s.array(s.lazy(() => callerSchema))),
    eventTime: s.optional(s.dateTime()),
    collaboratorName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
