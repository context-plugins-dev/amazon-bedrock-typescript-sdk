import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SaveBrowserSessionProfileResponse = {
  /** The unique identifier of the saved browser profile. */
  profileIdentifier: string;
  /**
   * The unique identifier of the browser associated with the session from which the profile was
   * saved.
   */
  browserIdentifier: string;
  /** The unique identifier of the browser session from which the profile was saved. */
  sessionId: string;
  /** The timestamp when the browser profile was last updated. This value is in ISO 8601 format. */
  lastUpdatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const saveBrowserSessionProfileResponseSchema: Schema<SaveBrowserSessionProfileResponse> =
  s.object<SaveBrowserSessionProfileResponse>(
    {
      profileIdentifier: s.string(),
      browserIdentifier: s.string(),
      sessionId: s.string(),
      lastUpdatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
