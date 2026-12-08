import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { intermediateStorageSchema, type IntermediateStorage } from "./intermediate-storage.js";
import { transformationSchema, type Transformation } from "./transformation.js";

export type CustomTransformationConfiguration = {
  intermediateStorage: IntermediateStorage;
  /** A Lambda function that processes documents. */
  transformations: Transformation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customTransformationConfigurationSchema: Schema<CustomTransformationConfiguration> =
  s.object<CustomTransformationConfiguration>(
    {
      intermediateStorage: intermediateStorageSchema,
      transformations: s.array(s.lazy(() => transformationSchema)),
    },
    { additionalProperties: s.json() },
  );
