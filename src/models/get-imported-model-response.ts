import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customModelUnitsSchema, type CustomModelUnits } from "./custom-model-units.js";
import { modelDataSourceSchema, type ModelDataSource } from "./model-data-source.js";

export type GetImportedModelResponse = {
  /** The Amazon Resource Name (ARN) associated with this imported model. */
  modelArn?: string;
  /** The name of the imported model. */
  modelName?: string;
  /** Job name associated with the imported model. */
  jobName?: string;
  /** Job Amazon Resource Name (ARN) associated with the imported model. */
  jobArn?: string;
  /** Exactly one member is set. */
  modelDataSource?: ModelDataSource;
  /** Creation time of the imported model. */
  creationTime?: Date;
  /** The architecture of the imported model. */
  modelArchitecture?: string;
  /** The imported model is encrypted at rest using this key. */
  modelKmsKeyArn?: string;
  /** Specifies if the imported model supports converse. */
  instructSupported?: boolean;
  customModelUnits?: CustomModelUnits;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getImportedModelResponseSchema: Schema<GetImportedModelResponse> =
  s.object<GetImportedModelResponse>(
    {
      modelArn: s.optional(s.string()),
      modelName: s.optional(s.string()),
      jobName: s.optional(s.string()),
      jobArn: s.optional(s.string()),
      modelDataSource: s.optional(s.lazy(() => modelDataSourceSchema)),
      creationTime: s.optional(s.dateTime()),
      modelArchitecture: s.optional(s.string()),
      modelKmsKeyArn: s.optional(s.string()),
      instructSupported: s.optional(s.boolean()),
      customModelUnits: s.optional(s.lazy(() => customModelUnitsSchema)),
    },
    { additionalProperties: s.json() },
  );
