import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BrowserProfilesRequest = {
  /**
   * The name of the browser profile. The name must be unique within your account and can contain
   * alphanumeric characters and underscores.
   */
  name: string;
  /**
   * A description of the browser profile. Use this field to describe the purpose or contents of the
   * profile.
   */
  description?: string;
  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock AgentCore ignores the request
   * but does not return an error.
   */
  clientToken?: string;
  /**
   * A map of tag keys and values to assign to the browser profile. Tags enable you to categorize
   * your resources in different ways, for example, by purpose, owner, or environment.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browserProfilesRequestSchema: Schema<BrowserProfilesRequest> = s.object<BrowserProfilesRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    clientToken: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
