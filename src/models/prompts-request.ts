import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { promptVariantSchema, type PromptVariant } from "./prompt-variant.js";

export type PromptsRequest = {
  /** A name for the prompt. */
  name: string;
  /** A description for the prompt. */
  description?: string;
  /** The Amazon Resource Name (ARN) of the KMS key to encrypt the prompt. */
  customerEncryptionKeyArn?: string;
  /**
   * The name of the default variant for the prompt. This value must match the name field in the
   * relevant PromptVariant object.
   */
  defaultVariant?: string;
  /** A list of objects, each containing details about a variant of the prompt. */
  variants?: PromptVariant[];
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * Any tags that you want to attach to the prompt. For more information, see Tagging resources in
   * Amazon Bedrock.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptsRequestSchema: Schema<PromptsRequest> = s.object<PromptsRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    customerEncryptionKeyArn: s.optional(s.string()),
    defaultVariant: s.optional(s.string()),
    variants: s.optional(s.array(s.lazy(() => promptVariantSchema))),
    clientToken: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
