import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  harnessAgentCoreBrowserConfigSchema,
  type HarnessAgentCoreBrowserConfig,
} from "./harness-agent-core-browser-config.js";
import {
  harnessAgentCoreCodeInterpreterConfigSchema,
  type HarnessAgentCoreCodeInterpreterConfig,
} from "./harness-agent-core-code-interpreter-config.js";
import {
  harnessAgentCoreGatewayConfigSchema,
  type HarnessAgentCoreGatewayConfig,
} from "./harness-agent-core-gateway-config.js";
import {
  harnessInlineFunctionConfigSchema,
  type HarnessInlineFunctionConfig,
} from "./harness-inline-function-config.js";
import { harnessRemoteMcpConfigSchema, type HarnessRemoteMcpConfig } from "./harness-remote-mcp-config.js";

/** Exactly one member is set. */
export type HarnessToolConfiguration = {
  remoteMcp?: HarnessRemoteMcpConfig;
  agentCoreBrowser?: HarnessAgentCoreBrowserConfig;
  agentCoreGateway?: HarnessAgentCoreGatewayConfig;
  inlineFunction?: HarnessInlineFunctionConfig;
  agentCoreCodeInterpreter?: HarnessAgentCoreCodeInterpreterConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessToolConfigurationSchema: Schema<HarnessToolConfiguration> =
  s.object<HarnessToolConfiguration>(
    {
      remoteMcp: s.optional(s.lazy(() => harnessRemoteMcpConfigSchema)),
      agentCoreBrowser: s.optional(s.lazy(() => harnessAgentCoreBrowserConfigSchema)),
      agentCoreGateway: s.optional(s.lazy(() => harnessAgentCoreGatewayConfigSchema)),
      inlineFunction: s.optional(s.lazy(() => harnessInlineFunctionConfigSchema)),
      agentCoreCodeInterpreter: s.optional(s.lazy(() => harnessAgentCoreCodeInterpreterConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
