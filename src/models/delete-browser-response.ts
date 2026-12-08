import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteBrowserResponseSchema,
  type StatusDeleteBrowserResponse,
} from "./status-delete-browser-response.js";

export type DeleteBrowserResponse = {
  /** The unique identifier of the deleted browser. */
  browserId: string;
  /** The current status of the browser deletion. */
  status: StatusDeleteBrowserResponse;
  /** The timestamp when the browser was last updated. */
  lastUpdatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBrowserResponseSchema: Schema<DeleteBrowserResponse> = s.object<DeleteBrowserResponse>(
  {
    browserId: s.string(),
    status: statusDeleteBrowserResponseSchema,
    lastUpdatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
