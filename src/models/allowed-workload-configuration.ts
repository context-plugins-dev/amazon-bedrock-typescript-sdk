import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hostingEnvironmentSchema, type HostingEnvironment } from "./hosting-environment.js";

export type AllowedWorkloadConfiguration = {
  /**
   * The list of hosting environments whose workloads are allowed to invoke the target. At launch,
   * the only supported hosting environment is AgentCore Gateway.
   */
  hostingEnvironments?: HostingEnvironment[];
  /** The list of workload identities that are allowed to invoke the target. */
  workloadIdentities?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const allowedWorkloadConfigurationSchema: Schema<AllowedWorkloadConfiguration> =
  s.object<AllowedWorkloadConfiguration>(
    {
      hostingEnvironments: s.optional(s.array(s.lazy(() => hostingEnvironmentSchema))),
      workloadIdentities: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
