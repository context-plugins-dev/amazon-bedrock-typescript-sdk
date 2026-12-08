import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusSubmitRegistryRecordForApprovalResponseSchema,
  type StatusSubmitRegistryRecordForApprovalResponse,
} from "./status-submit-registry-record-for-approval-response.js";

export type SubmitRegistryRecordForApprovalResponse = {
  /** The Amazon Resource Name (ARN) of the registry that contains the record. */
  registryArn: string;
  /** The Amazon Resource Name (ARN) of the registry record. */
  recordArn: string;
  /** The unique identifier of the registry record. */
  recordId: string;
  /** The resulting status of the registry record after submission. */
  status: StatusSubmitRegistryRecordForApprovalResponse;
  /** The timestamp when the record was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const submitRegistryRecordForApprovalResponseSchema: Schema<SubmitRegistryRecordForApprovalResponse> =
  s.object<SubmitRegistryRecordForApprovalResponse>(
    {
      registryArn: s.string(),
      recordArn: s.string(),
      recordId: s.string(),
      status: statusSubmitRegistryRecordForApprovalResponseSchema,
      updatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
