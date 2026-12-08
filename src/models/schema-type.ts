import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The schema type of the dataset. */
export const SchemaType = {
  AgentcoreEvaluationPredefinedV1: "AGENTCORE_EVALUATION_PREDEFINED_V1",
  AgentcoreEvaluationSimulatedV1: "AGENTCORE_EVALUATION_SIMULATED_V1",
  ThirdPartyEvaluationV1: "THIRD_PARTY_EVALUATION_V1",
} as const;
export type SchemaType = (typeof SchemaType)[keyof typeof SchemaType] | (string & {});

export const schemaTypeSchema: EnumSchema<SchemaType> = s.enumOf<SchemaType>(SchemaType);
