import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BrowserProfileConfiguration = {
  /**
   * The unique identifier of the browser profile. This identifier is used to reference the profile
   * when starting new browser sessions or saving session data to the profile.
   */
  profileIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browserProfileConfigurationSchema: Schema<BrowserProfileConfiguration> =
  s.object<BrowserProfileConfiguration>(
    {
      profileIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
