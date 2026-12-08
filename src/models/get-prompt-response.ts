import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { promptVariantSchema, type PromptVariant } from "./prompt-variant.js";

export type GetPromptResponse = {
  /** The name of the prompt. */
  name: string;
  /** The descriptino of the prompt. */
  description?: string;
  /** The Amazon Resource Name (ARN) of the KMS key that the prompt is encrypted with. */
  customerEncryptionKeyArn?: string;
  /**
   * The name of the default variant for the prompt. This value must match the name field in the
   * relevant PromptVariant object.
   */
  defaultVariant?: string;
  /** A list of objects, each containing details about a variant of the prompt. */
  variants?: PromptVariant[];
  /** The unique identifier of the prompt. */
  id: string;
  /**
   * The Amazon Resource Name (ARN) of the prompt or the prompt version (if you specified a version
   * in the request).
   */
  arn: string;
  /** The version of the prompt. */
  version: string;
  /** The time at which the prompt was created. */
  createdAt: Date;
  /** The time at which the prompt was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPromptResponseSchema: Schema<GetPromptResponse> = s.object<GetPromptResponse>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    customerEncryptionKeyArn: s.optional(s.string()),
    defaultVariant: s.optional(s.string()),
    variants: s.optional(s.array(s.lazy(() => promptVariantSchema))),
    id: s.string(),
    arn: s.string(),
    version: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
