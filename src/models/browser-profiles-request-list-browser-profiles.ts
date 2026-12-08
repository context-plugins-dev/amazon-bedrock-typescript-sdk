import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BrowserProfilesRequestListBrowserProfiles = {
  /** The name of the browser profile to filter results by. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browserProfilesRequestListBrowserProfilesSchema: Schema<BrowserProfilesRequestListBrowserProfiles> =
  s.object<BrowserProfilesRequestListBrowserProfiles>(
    {
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
