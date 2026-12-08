import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pineconeFieldMappingSchema, type PineconeFieldMapping } from "./pinecone-field-mapping.js";

export type PineconeConfiguration = {
  /** The endpoint URL for your index management page. */
  connectionString: string;
  /**
   * The Amazon Resource Name (ARN) of the secret that you created in Secrets Manager that is linked
   * to your Pinecone API key.
   */
  credentialsSecretArn: string;
  /** The namespace to be used to write new data to your database. */
  namespace?: string;
  fieldMapping: PineconeFieldMapping;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pineconeConfigurationSchema: Schema<PineconeConfiguration> = s.object<PineconeConfiguration>(
  {
    connectionString: s.string(),
    credentialsSecretArn: s.string(),
    namespace: s.optional(s.string()),
    fieldMapping: pineconeFieldMappingSchema,
  },
  { additionalProperties: s.json() },
);
