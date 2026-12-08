import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Versioned schema type governing the structure of examples. Immutable after creation. */
export const SchemaTypeDatasetsRequest = {
  AgentcoreEvaluationPredefinedV1: "AGENTCORE_EVALUATION_PREDEFINED_V1",
  AgentcoreEvaluationSimulatedV1: "AGENTCORE_EVALUATION_SIMULATED_V1",
  ThirdPartyEvaluationV1: "THIRD_PARTY_EVALUATION_V1",
} as const;
export type SchemaTypeDatasetsRequest =
  | (typeof SchemaTypeDatasetsRequest)[keyof typeof SchemaTypeDatasetsRequest]
  | (string & {});

export const schemaTypeDatasetsRequestSchema: EnumSchema<SchemaTypeDatasetsRequest> =
  s.enumOf<SchemaTypeDatasetsRequest>(SchemaTypeDatasetsRequest);
