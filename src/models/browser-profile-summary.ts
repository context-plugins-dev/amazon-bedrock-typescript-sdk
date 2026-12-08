import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockBrowserProfilesApiSchema,
  type StatusAmazonBedrockBrowserProfilesApi,
} from "./status-amazon-bedrock-browser-profiles-api.js";

export type BrowserProfileSummary = {
  /** The unique identifier of the browser profile. */
  profileId: string;
  /** The Amazon Resource Name (ARN) of the browser profile. */
  profileArn: string;
  /** The name of the browser profile. */
  name: string;
  /** The description of the browser profile. */
  description?: string;
  /**
   * The current status of the browser profile. Possible values include READY, SAVING, DELETING, and
   * DELETED.
   */
  status: StatusAmazonBedrockBrowserProfilesApi;
  /** The timestamp when the browser profile was created. */
  createdAt: Date;
  /** The timestamp when the browser profile was last updated. */
  lastUpdatedAt: Date;
  /** The timestamp when browser session data was last saved to this profile. */
  lastSavedAt?: Date;
  /** The identifier of the browser session from which data was last saved to this profile. */
  lastSavedBrowserSessionId?: string;
  /** The identifier of the browser from which data was last saved to this profile. */
  lastSavedBrowserId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browserProfileSummarySchema: Schema<BrowserProfileSummary> = s.object<BrowserProfileSummary>(
  {
    profileId: s.string(),
    profileArn: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    status: statusAmazonBedrockBrowserProfilesApiSchema,
    createdAt: s.dateTime(),
    lastUpdatedAt: s.dateTime(),
    lastSavedAt: s.optional(s.dateTime()),
    lastSavedBrowserSessionId: s.optional(s.string()),
    lastSavedBrowserId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
