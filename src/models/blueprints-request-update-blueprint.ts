import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blueprintStageSchema, type BlueprintStage } from "./blueprint-stage.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";

export type BlueprintsRequestUpdateBlueprint = {
  schema: string;
  blueprintStage?: BlueprintStage;
  encryptionConfiguration?: EncryptionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blueprintsRequestUpdateBlueprintSchema: Schema<BlueprintsRequestUpdateBlueprint> =
  s.object<BlueprintsRequestUpdateBlueprint>(
    {
      schema: s.string(),
      blueprintStage: s.optional(s.lazy(() => blueprintStageSchema)),
      encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
