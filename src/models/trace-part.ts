import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { callerSchema, type Caller } from "./caller.js";
import { traceSchema, type Trace } from "./trace.js";

export type TracePart = {
  /** The unique identifier of the session with the agent. */
  sessionId?: string;
  /** Exactly one member is set. */
  trace?: Trace;
  /** The part's caller chain. */
  callerChain?: Caller[];
  /** The time of the trace. */
  eventTime?: Date;
  /** The part's collaborator name. */
  collaboratorName?: string;
  /** The unique identifier of the agent. */
  agentId?: string;
  /** The unique identifier of the alias of the agent. */
  agentAliasId?: string;
  /** The version of the agent. */
  agentVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tracePartSchema: Schema<TracePart> = s.object<TracePart>(
  {
    sessionId: s.optional(s.string()),
    trace: s.optional(s.lazy(() => traceSchema)),
    callerChain: s.optional(s.array(s.lazy(() => callerSchema))),
    eventTime: s.optional(s.dateTime()),
    collaboratorName: s.optional(s.string()),
    agentId: s.optional(s.string()),
    agentAliasId: s.optional(s.string()),
    agentVersion: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
