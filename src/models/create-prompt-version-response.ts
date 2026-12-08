import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  promptVariantAmazonBedrockVersionsApiSchema,
  type PromptVariantAmazonBedrockVersionsApi,
} from "./prompt-variant-amazon-bedrock-versions-api.js";

export type CreatePromptVersionResponse = {
  /** The name of the prompt. */
  name: string;
  /** A description for the version. */
  description?: string;
  /** The Amazon Resource Name (ARN) of the KMS key to encrypt the version of the prompt. */
  customerEncryptionKeyArn?: string;
  /**
   * The name of the default variant for the prompt. This value must match the name field in the
   * relevant PromptVariant object.
   */
  defaultVariant?: string;
  /** A list of objects, each containing details about a variant of the prompt. */
  variants?: PromptVariantAmazonBedrockVersionsApi[];
  /** The unique identifier of the prompt. */
  id: string;
  /** The Amazon Resource Name (ARN) of the version of the prompt. */
  arn: string;
  /**
   * The version of the prompt that was created. Versions are numbered incrementally, starting from
   * 1.
   */
  version: string;
  /** The time at which the prompt was created. */
  createdAt: Date;
  /** The time at which the prompt was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPromptVersionResponseSchema: Schema<CreatePromptVersionResponse> =
  s.object<CreatePromptVersionResponse>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      customerEncryptionKeyArn: s.optional(s.string()),
      defaultVariant: s.optional(s.string()),
      variants: s.optional(s.array(s.lazy(() => promptVariantAmazonBedrockVersionsApiSchema))),
      id: s.string(),
      arn: s.string(),
      version: s.string(),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
