import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantXldussSchema, type StatusVariantXlduss } from "./status-variant-xlduss.js";

export type CreateBrowserProfileResponse = {
  /** The unique identifier of the created browser profile. */
  profileId: string;
  /** The Amazon Resource Name (ARN) of the created browser profile. */
  profileArn: string;
  /** The timestamp when the browser profile was created. */
  createdAt: Date;
  /** The current status of the browser profile. */
  status: StatusVariantXlduss;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBrowserProfileResponseSchema: Schema<CreateBrowserProfileResponse> =
  s.object<CreateBrowserProfileResponse>(
    {
      profileId: s.string(),
      profileArn: s.string(),
      createdAt: s.dateTime(),
      status: statusVariantXldussSchema,
    },
    { additionalProperties: s.json() },
  );
