import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the orchestration strategy for the agent. */
export const OrchestrationType = {
  Default: "DEFAULT",
  CustomOrchestration: "CUSTOM_ORCHESTRATION",
} as const;
export type OrchestrationType = (typeof OrchestrationType)[keyof typeof OrchestrationType] | (string & {});

export const orchestrationTypeSchema: EnumSchema<OrchestrationType> =
  s.enumOf<OrchestrationType>(OrchestrationType);
