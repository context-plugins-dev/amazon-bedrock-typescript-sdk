import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current lifecycle status of the VPC configuration. */
export const StatusVariantJpmgtq = {
  Creating: "CREATING",
  Created: "CREATED",
  Deleting: "DELETING",
  CreateFailed: "CREATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusVariantJpmgtq =
  | (typeof StatusVariantJpmgtq)[keyof typeof StatusVariantJpmgtq]
  | (string & {});

export const statusVariantJpmgtqSchema: EnumSchema<StatusVariantJpmgtq> =
  s.enumOf<StatusVariantJpmgtq>(StatusVariantJpmgtq);
