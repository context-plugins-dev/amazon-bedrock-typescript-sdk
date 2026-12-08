import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyGenerationSchema, type PolicyGeneration } from "./policy-generation.js";

export type ListPolicyGenerationsResponse = {
  /** An array of policy generation objects that match the specified criteria. */
  policyGenerations: PolicyGeneration[];
  /**
   * A pagination token for retrieving additional policy generations if more results are available.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPolicyGenerationsResponseSchema: Schema<ListPolicyGenerationsResponse> =
  s.object<ListPolicyGenerationsResponse>(
    {
      policyGenerations: s.array(s.lazy(() => policyGenerationSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
