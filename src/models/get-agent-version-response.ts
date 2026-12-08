import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentVersionSchema, type AgentVersion } from "./agent-version.js";

export type GetAgentVersionResponse = {
  agentVersion: AgentVersion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAgentVersionResponseSchema: Schema<GetAgentVersionResponse> =
  s.object<GetAgentVersionResponse>(
    {
      agentVersion: agentVersionSchema,
    },
    { additionalProperties: s.json() },
  );
