import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The enterprise policy type. See BrowserEnterprisePolicyType. */
export const TypeAmazonBedrockSessionsApi = {
  Managed: "MANAGED",
  Recommended: "RECOMMENDED",
} as const;
export type TypeAmazonBedrockSessionsApi =
  | (typeof TypeAmazonBedrockSessionsApi)[keyof typeof TypeAmazonBedrockSessionsApi]
  | (string & {});

export const typeAmazonBedrockSessionsApiSchema: EnumSchema<TypeAmazonBedrockSessionsApi> =
  s.enumOf<TypeAmazonBedrockSessionsApi>(TypeAmazonBedrockSessionsApi);
