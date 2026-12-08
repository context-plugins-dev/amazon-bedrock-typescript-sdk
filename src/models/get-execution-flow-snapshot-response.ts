import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetExecutionFlowSnapshotResponse = {
  /** The unique identifier of the flow. */
  flowIdentifier: string;
  /** The unique identifier of the flow alias used for the flow execution. */
  flowAliasIdentifier: string;
  /** The version of the flow used for the flow execution. */
  flowVersion: string;
  /** The Amazon Resource Name (ARN) of the IAM service role that's used by the flow execution. */
  executionRoleArn: string;
  /**
   * The flow definition used for the flow execution, including the nodes, connections, and
   * configuration at the time when the execution started. The definition returns as a string that
   * follows the structure of a FlowDefinition object.
   */
  definition: string;
  /**
   * The Amazon Resource Name (ARN) of the customer managed KMS key that's used to encrypt the flow
   * snapshot.
   */
  customerEncryptionKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getExecutionFlowSnapshotResponseSchema: Schema<GetExecutionFlowSnapshotResponse> =
  s.object<GetExecutionFlowSnapshotResponse>(
    {
      flowIdentifier: s.string(),
      flowAliasIdentifier: s.string(),
      flowVersion: s.string(),
      executionRoleArn: s.string(),
      definition: s.string(),
      customerEncryptionKeyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
