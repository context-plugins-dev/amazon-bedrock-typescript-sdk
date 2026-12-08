import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metadataAttributeSchemaSchema, type MetadataAttributeSchema } from "./metadata-attribute-schema.js";

export type ImplicitFilterConfiguration = {
  /**
   * A list of metadata attribute schemas that define the structure and properties of metadata
   * fields used for implicit filtering. Each attribute defines a key, type, and optional
   * description.
   */
  metadataAttributes: MetadataAttributeSchema[];
  /**
   * The Amazon Resource Name (ARN) of the foundation model used for implicit filtering. This model
   * processes the query to extract relevant filtering criteria.
   */
  modelArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const implicitFilterConfigurationSchema: Schema<ImplicitFilterConfiguration> =
  s.object<ImplicitFilterConfiguration>(
    {
      metadataAttributes: s.array(s.lazy(() => metadataAttributeSchemaSchema)),
      modelArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
