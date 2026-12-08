import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  harnessAgentCoreRuntimeEnvironmentRequestSchema,
  type HarnessAgentCoreRuntimeEnvironmentRequest,
} from "./harness-agent-core-runtime-environment-request.js";

/** Exactly one member is set. */
export type HarnessEnvironmentProviderRequest = {
  agentCoreRuntimeEnvironment?: HarnessAgentCoreRuntimeEnvironmentRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessEnvironmentProviderRequestSchema: Schema<HarnessEnvironmentProviderRequest> =
  s.object<HarnessEnvironmentProviderRequest>(
    {
      agentCoreRuntimeEnvironment: s.optional(s.lazy(() => harnessAgentCoreRuntimeEnvironmentRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
