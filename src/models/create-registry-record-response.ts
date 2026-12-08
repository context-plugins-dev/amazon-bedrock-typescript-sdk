import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusCreateRegistryRecordResponseSchema,
  type StatusCreateRegistryRecordResponse,
} from "./status-create-registry-record-response.js";

export type CreateRegistryRecordResponse = {
  /** The Amazon Resource Name (ARN) of the created registry record. */
  recordArn: string;
  /**
   * The status of the registry record. Set to CREATING while the asynchronous workflow is in
   * progress.
   */
  status: StatusCreateRegistryRecordResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRegistryRecordResponseSchema: Schema<CreateRegistryRecordResponse> =
  s.object<CreateRegistryRecordResponse>(
    {
      recordArn: s.string(),
      status: statusCreateRegistryRecordResponseSchema,
    },
    { additionalProperties: s.json() },
  );
