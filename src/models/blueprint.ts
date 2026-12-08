import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  blueprintOptimizationSampleSchema,
  type BlueprintOptimizationSample,
} from "./blueprint-optimization-sample.js";
import { blueprintStageSchema, type BlueprintStage } from "./blueprint-stage.js";
import {
  typeAmazonBedrockBlueprintsApiSchema,
  type TypeAmazonBedrockBlueprintsApi,
} from "./type-amazon-bedrock-blueprints-api.js";

export type Blueprint = {
  blueprintArn: string;
  schema: string;
  type: TypeAmazonBedrockBlueprintsApi;
  creationTime: Date;
  lastModifiedTime: Date;
  blueprintName: string;
  blueprintVersion?: string;
  blueprintStage?: BlueprintStage;
  kmsKeyId?: string;
  kmsEncryptionContext?: Record<string, string>;
  optimizationSamples?: BlueprintOptimizationSample[];
  optimizationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blueprintSchema: Schema<Blueprint> = s.object<Blueprint>(
  {
    blueprintArn: s.string(),
    schema: s.string(),
    type: typeAmazonBedrockBlueprintsApiSchema,
    creationTime: s.dateTime(),
    lastModifiedTime: s.dateTime(),
    blueprintName: s.string(),
    blueprintVersion: s.optional(s.string()),
    blueprintStage: s.optional(s.lazy(() => blueprintStageSchema)),
    kmsKeyId: s.optional(s.string()),
    kmsEncryptionContext: s.optional(s.record(s.string(), s.string())),
    optimizationSamples: s.optional(s.array(s.lazy(() => blueprintOptimizationSampleSchema))),
    optimizationTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
