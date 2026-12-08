import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The schema type declared at create time. Immutable after creation. */
export const SchemaTypeGetDatasetResponse = {
  AgentcoreEvaluationPredefinedV1: "AGENTCORE_EVALUATION_PREDEFINED_V1",
  AgentcoreEvaluationSimulatedV1: "AGENTCORE_EVALUATION_SIMULATED_V1",
  ThirdPartyEvaluationV1: "THIRD_PARTY_EVALUATION_V1",
} as const;
export type SchemaTypeGetDatasetResponse =
  | (typeof SchemaTypeGetDatasetResponse)[keyof typeof SchemaTypeGetDatasetResponse]
  | (string & {});

export const schemaTypeGetDatasetResponseSchema: EnumSchema<SchemaTypeGetDatasetResponse> =
  s.enumOf<SchemaTypeGetDatasetResponse>(SchemaTypeGetDatasetResponse);
