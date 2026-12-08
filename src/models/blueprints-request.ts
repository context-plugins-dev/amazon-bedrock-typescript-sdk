import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockDataAutomationTagSchema,
  type BedrockDataAutomationTag,
} from "./bedrock-data-automation-tag.js";
import { blueprintStageSchema, type BlueprintStage } from "./blueprint-stage.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";
import {
  typeAmazonBedrockBlueprintsApiSchema,
  type TypeAmazonBedrockBlueprintsApi,
} from "./type-amazon-bedrock-blueprints-api.js";

export type BlueprintsRequest = {
  blueprintName: string;
  type: TypeAmazonBedrockBlueprintsApi;
  blueprintStage?: BlueprintStage;
  schema: string;
  clientToken?: string;
  encryptionConfiguration?: EncryptionConfiguration;
  tags?: BedrockDataAutomationTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blueprintsRequestSchema: Schema<BlueprintsRequest> = s.object<BlueprintsRequest>(
  {
    blueprintName: s.string(),
    type: typeAmazonBedrockBlueprintsApiSchema,
    blueprintStage: s.optional(s.lazy(() => blueprintStageSchema)),
    schema: s.string(),
    clientToken: s.optional(s.string()),
    encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
    tags: s.optional(s.array(s.lazy(() => bedrockDataAutomationTagSchema))),
  },
  { additionalProperties: s.json() },
);
