import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockDataAutomationTagSchema,
  type BedrockDataAutomationTag,
} from "./bedrock-data-automation-tag.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";

export type DataAutomationLibrariesRequest = {
  libraryName: string;
  libraryDescription?: string;
  clientToken?: string;
  encryptionConfiguration?: EncryptionConfiguration;
  tags?: BedrockDataAutomationTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAutomationLibrariesRequestSchema: Schema<DataAutomationLibrariesRequest> =
  s.object<DataAutomationLibrariesRequest>(
    {
      libraryName: s.string(),
      libraryDescription: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
      tags: s.optional(s.array(s.lazy(() => bedrockDataAutomationTagSchema))),
    },
    { additionalProperties: s.json() },
  );
