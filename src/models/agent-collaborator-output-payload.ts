import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { returnControlPayloadSchema, type ReturnControlPayload } from "./return-control-payload.js";
import {
  typeAgentCollaboratorOutputPayloadSchema,
  type TypeAgentCollaboratorOutputPayload,
} from "./type-agent-collaborator-output-payload.js";

export type AgentCollaboratorOutputPayload = {
  /** The type of output. */
  type?: TypeAgentCollaboratorOutputPayload;
  /** Text output. */
  text?: string;
  returnControlPayload?: ReturnControlPayload;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentCollaboratorOutputPayloadSchema: Schema<AgentCollaboratorOutputPayload> =
  s.object<AgentCollaboratorOutputPayload>(
    {
      type: s.optional(s.lazy(() => typeAgentCollaboratorOutputPayloadSchema)),
      text: s.optional(s.string()),
      returnControlPayload: s.optional(s.lazy(() => returnControlPayloadSchema)),
    },
    { additionalProperties: s.json() },
  );
