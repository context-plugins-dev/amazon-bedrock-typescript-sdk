import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  harnessToolConfigurationSchema,
  type HarnessToolConfiguration,
} from "./harness-tool-configuration.js";
import {
  typeAmazonBedrockHarnessesApiSchema,
  type TypeAmazonBedrockHarnessesApi,
} from "./type-amazon-bedrock-harnesses-api.js";

export type HarnessTool = {
  /** The type of tool. */
  type: TypeAmazonBedrockHarnessesApi;
  /** Unique name for the tool. If not provided, a name will be inferred or generated. */
  name?: string;
  /** Exactly one member is set. */
  config?: HarnessToolConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessToolSchema: Schema<HarnessTool> = s.object<HarnessTool>(
  {
    type: typeAmazonBedrockHarnessesApiSchema,
    name: s.optional(s.string()),
    config: s.optional(s.lazy(() => harnessToolConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
