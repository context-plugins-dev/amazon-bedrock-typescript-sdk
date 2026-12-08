import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeConfigurationSchema, type CodeConfiguration } from "./code-configuration.js";
import { containerConfigurationSchema, type ContainerConfiguration } from "./container-configuration.js";

/** Exactly one member is set. */
export type AgentRuntimeArtifact = {
  containerConfiguration?: ContainerConfiguration;
  codeConfiguration?: CodeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentRuntimeArtifactSchema: Schema<AgentRuntimeArtifact> = s.object<AgentRuntimeArtifact>(
  {
    containerConfiguration: s.optional(s.lazy(() => containerConfigurationSchema)),
    codeConfiguration: s.optional(s.lazy(() => codeConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
