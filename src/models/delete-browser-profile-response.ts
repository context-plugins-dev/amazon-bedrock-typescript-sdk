import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteBrowserProfileResponseSchema,
  type StatusDeleteBrowserProfileResponse,
} from "./status-delete-browser-profile-response.js";

export type DeleteBrowserProfileResponse = {
  /** The unique identifier of the deleted browser profile. */
  profileId: string;
  /** The Amazon Resource Name (ARN) of the deleted browser profile. */
  profileArn: string;
  /** The current status of the browser profile deletion. */
  status: StatusDeleteBrowserProfileResponse;
  /** The timestamp when the browser profile was last updated. */
  lastUpdatedAt: Date;
  /** The timestamp when browser session data was last saved to this profile before deletion. */
  lastSavedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBrowserProfileResponseSchema: Schema<DeleteBrowserProfileResponse> =
  s.object<DeleteBrowserProfileResponse>(
    {
      profileId: s.string(),
      profileArn: s.string(),
      status: statusDeleteBrowserProfileResponseSchema,
      lastUpdatedAt: s.dateTime(),
      lastSavedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
