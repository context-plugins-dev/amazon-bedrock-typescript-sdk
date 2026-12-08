import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyGenerationAssetSchema, type PolicyGenerationAsset } from "./policy-generation-asset.js";

export type ListPolicyGenerationAssetsResponse = {
  /**
   * An array of generated policy assets including Dogwood policies and related artifacts from the
   * AI-powered policy generation process. Each asset represents a different policy option or
   * variation generated from the original natural language input.
   */
  policyGenerationAssets?: PolicyGenerationAsset[];
  /**
   * A pagination token that can be used in subsequent ListPolicyGenerationAssets calls to retrieve
   * additional assets. This token is only present when there are more generated policy assets
   * available beyond the current response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPolicyGenerationAssetsResponseSchema: Schema<ListPolicyGenerationAssetsResponse> =
  s.object<ListPolicyGenerationAssetsResponse>(
    {
      policyGenerationAssets: s.optional(s.array(s.lazy(() => policyGenerationAssetSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
