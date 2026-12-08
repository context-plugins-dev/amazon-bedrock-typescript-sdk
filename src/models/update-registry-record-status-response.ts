import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusUpdateRegistryRecordStatusResponseSchema,
  type StatusUpdateRegistryRecordStatusResponse,
} from "./status-update-registry-record-status-response.js";

export type UpdateRegistryRecordStatusResponse = {
  /** The Amazon Resource Name (ARN) of the registry that contains the record. */
  registryArn: string;
  /** The Amazon Resource Name (ARN) of the registry record. */
  recordArn: string;
  /** The unique identifier of the registry record. */
  recordId: string;
  /** The resulting status of the registry record. */
  status: StatusUpdateRegistryRecordStatusResponse;
  /** The reason for the status change. */
  statusReason: string;
  /** The timestamp when the record was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRegistryRecordStatusResponseSchema: Schema<UpdateRegistryRecordStatusResponse> =
  s.object<UpdateRegistryRecordStatusResponse>(
    {
      registryArn: s.string(),
      recordArn: s.string(),
      recordId: s.string(),
      status: statusUpdateRegistryRecordStatusResponseSchema,
      statusReason: s.string(),
      updatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
