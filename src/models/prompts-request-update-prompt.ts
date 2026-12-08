import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { promptVariantSchema, type PromptVariant } from "./prompt-variant.js";

export type PromptsRequestUpdatePrompt = {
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptsRequestUpdatePromptSchema: Schema<PromptsRequestUpdatePrompt> =
  s.object<PromptsRequestUpdatePrompt>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      customerEncryptionKeyArn: s.optional(s.string()),
      defaultVariant: s.optional(s.string()),
      variants: s.optional(s.array(s.lazy(() => promptVariantSchema))),
    },
    { additionalProperties: s.json() },
  );
