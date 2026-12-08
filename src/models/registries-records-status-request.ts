import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusRegistriesRecordsStatusRequestSchema,
  type StatusRegistriesRecordsStatusRequest,
} from "./status-registries-records-status-request.js";

export type RegistriesRecordsStatusRequest = {
  /** The target status for the registry record. */
  status: StatusRegistriesRecordsStatusRequest;
  /** The reason for the status change, such as why the record was approved or rejected. */
  statusReason: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registriesRecordsStatusRequestSchema: Schema<RegistriesRecordsStatusRequest> =
  s.object<RegistriesRecordsStatusRequest>(
    {
      status: statusRegistriesRecordsStatusRequestSchema,
      statusReason: s.string(),
    },
    { additionalProperties: s.json() },
  );
