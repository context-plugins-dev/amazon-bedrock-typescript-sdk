import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lastTransitionStatusGetRetrievalInstructionResponseSchema,
  type LastTransitionStatusGetRetrievalInstructionResponse,
} from "./last-transition-status-get-retrieval-instruction-response.js";
import {
  retrievalInstructionContentSchema,
  type RetrievalInstructionContent,
} from "./retrieval-instruction-content.js";
import {
  retrievalInstructionFailureReasonSchema,
  type RetrievalInstructionFailureReason,
} from "./retrieval-instruction-failure-reason.js";
import {
  statusGetRetrievalInstructionResponseSchema,
  type StatusGetRetrievalInstructionResponse,
} from "./status-get-retrieval-instruction-response.js";

export type GetRetrievalInstructionResponse = {
  /** The identifier of the retrieval instruction. */
  retrievalInstructionId: string;
  /** The ARN of the retrieval instruction. */
  retrievalInstructionArn: string;
  /** The name of the retrieval instruction. */
  name: string;
  /**
   * Specifies whether you can use the instruction. You can resolve only an ACTIVE instruction at
   * retrieval time. Monotone: INACTIVE to ACTIVE once, never back. Numbered versions are always
   * ACTIVE.
   */
  status: StatusGetRetrievalInstructionResponse;
  /**
   * The outcome or in-progress state of the most recent create or update. CREATING or UPDATING
   * means the operation is still running. Independent of status. Always has a value from the create
   * 202 onward. On a numbered version this is always CREATE_SUCCESSFUL: a version is created once,
   * from reviewed content, and is immutable.
   */
  lastTransitionStatus: LastTransitionStatusGetRetrievalInstructionResponse;
  instruction?: RetrievalInstructionContent;
  /**
   * When the retrieval instruction was created. On a numbered version, when that version was
   * created.
   */
  createdAt: Date;
  /**
   * When the retrieval instruction was last updated. Equal to createdAt on a numbered version,
   * which is immutable.
   */
  updatedAt: Date;
  /**
   * A description of the retrieval instruction. On a numbered version, the description of that
   * version.
   */
  description?: string;
  /**
   * The ARN of the customer managed KMS key protecting this content, when one was supplied at
   * create.
   */
  customerEncryptionKeyArn?: string;
  /**
   * Why the most recent create or update was rejected. One entry for each rejected field, or a
   * single entry when the review itself failed. Each entry has a machine-readable code and a
   * message, and names the field when it applies to one. The service includes this field only when
   * lastTransitionStatus is CREATE_FAILED or UPDATE_FAILED. Never present on a numbered version.
   */
  lastTransitionStatusReasons?: RetrievalInstructionFailureReason[];
  /** The version this response describes: a version number, or DRAFT. */
  version?: string;
  /**
   * The largest version number that currently exists for this retrieval instruction, that is, the
   * newest version you can retrieve. Present only on a DRAFT read, and only when at least one
   * version exists. Because version numbers are never reused, deleting versions can leave gaps:
   * this is the newest existing version, not a count and not the highest number ever created.
   */
  latestVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRetrievalInstructionResponseSchema: Schema<GetRetrievalInstructionResponse> =
  s.object<GetRetrievalInstructionResponse>(
    {
      retrievalInstructionId: s.string(),
      retrievalInstructionArn: s.string(),
      name: s.string(),
      status: statusGetRetrievalInstructionResponseSchema,
      lastTransitionStatus: lastTransitionStatusGetRetrievalInstructionResponseSchema,
      instruction: s.optional(s.lazy(() => retrievalInstructionContentSchema)),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      description: s.optional(s.string()),
      customerEncryptionKeyArn: s.optional(s.string()),
      lastTransitionStatusReasons: s.optional(s.array(s.lazy(() => retrievalInstructionFailureReasonSchema))),
      version: s.optional(s.string()),
      latestVersion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
