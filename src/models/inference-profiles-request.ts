import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inferenceProfileModelSourceSchema,
  type InferenceProfileModelSource,
} from "./inference-profile-model-source.js";
import { tagSchema, type Tag } from "./tag.js";

export type InferenceProfilesRequest = {
  /** A name for the inference profile. */
  inferenceProfileName: string;
  /** A description for the inference profile. */
  description?: string;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency.
   */
  clientRequestToken?: string;
  /** Exactly one member is set. */
  modelSource: InferenceProfileModelSource;
  /**
   * An array of objects, each of which contains a tag and its value. For more information, see
   * Tagging resources in the Amazon Bedrock User Guide.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inferenceProfilesRequestSchema: Schema<InferenceProfilesRequest> =
  s.object<InferenceProfilesRequest>(
    {
      inferenceProfileName: s.string(),
      description: s.optional(s.string()),
      clientRequestToken: s.optional(s.string()),
      modelSource: inferenceProfileModelSourceSchema,
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
