import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  retrievalInstructionContentSchema,
  type RetrievalInstructionContent,
} from "./retrieval-instruction-content.js";

export type RetrievalinstructionsRequest = {
  /**
   * A caller-supplied token that makes a retried create return the existing resource rather than a
   * second one. The window is 8 hours.
   */
  clientToken?: string;
  /** Specifies the name of the retrieval instruction. */
  name: string;
  instruction: RetrievalInstructionContent;
  /** Specifies a description of the retrieval instruction. */
  description?: string;
  /**
   * The Amazon Resource Name (ARN) of a customer managed AWS Key Management Service (AWS KMS) key
   * used to encrypt the instruction content at rest. If you omit it, the service uses an AWS owned
   * key. You fix the key at create and cannot change it later.
   */
  customerEncryptionKeyArn?: string;
  /** Tags for the retrieval instruction. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrievalinstructionsRequestSchema: Schema<RetrievalinstructionsRequest> =
  s.object<RetrievalinstructionsRequest>(
    {
      clientToken: s.optional(s.string()),
      name: s.string(),
      instruction: retrievalInstructionContentSchema,
      description: s.optional(s.string()),
      customerEncryptionKeyArn: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
