import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Job Status. */
export const StatusCreated = {
  Created: "Created",
  InProgress: "InProgress",
  Success: "Success",
  ServiceError: "ServiceError",
  ClientError: "ClientError",
} as const;
export type StatusCreated = (typeof StatusCreated)[keyof typeof StatusCreated] | (string & {});

export const statusCreatedSchema: EnumSchema<StatusCreated> = s.enumOf<StatusCreated>(StatusCreated);
