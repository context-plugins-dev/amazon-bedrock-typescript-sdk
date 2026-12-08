import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entityTypeInfoSchema, type EntityTypeInfo } from "./entity-type-info.js";
import {
  statusAmazonBedrockDataAutomationLibrariesApiSchema,
  type StatusAmazonBedrockDataAutomationLibrariesApi,
} from "./status-amazon-bedrock-data-automation-libraries-api.js";

export type DataAutomationLibrary = {
  libraryArn: string;
  creationTime: Date;
  libraryName: string;
  libraryDescription?: string;
  status: StatusAmazonBedrockDataAutomationLibrariesApi;
  entityTypes?: EntityTypeInfo[];
  kmsKeyId?: string;
  kmsEncryptionContext?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAutomationLibrarySchema: Schema<DataAutomationLibrary> = s.object<DataAutomationLibrary>(
  {
    libraryArn: s.string(),
    creationTime: s.dateTime(),
    libraryName: s.string(),
    libraryDescription: s.optional(s.string()),
    status: statusAmazonBedrockDataAutomationLibrariesApiSchema,
    entityTypes: s.optional(s.array(s.lazy(() => entityTypeInfoSchema))),
    kmsKeyId: s.optional(s.string()),
    kmsEncryptionContext: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
