import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  harnessAgentCoreRuntimeEnvironmentSchema,
  type HarnessAgentCoreRuntimeEnvironment,
} from "./harness-agent-core-runtime-environment.js";

/** Exactly one member is set. */
export type HarnessEnvironmentProvider = {
  agentCoreRuntimeEnvironment?: HarnessAgentCoreRuntimeEnvironment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessEnvironmentProviderSchema: Schema<HarnessEnvironmentProvider> =
  s.object<HarnessEnvironmentProvider>(
    {
      agentCoreRuntimeEnvironment: s.optional(s.lazy(() => harnessAgentCoreRuntimeEnvironmentSchema)),
    },
    { additionalProperties: s.json() },
  );
