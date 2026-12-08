import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  atlassianOauth2ProviderConfigInputSchema,
  type AtlassianOauth2ProviderConfigInput,
} from "./atlassian-oauth2-provider-config-input.js";
import {
  customOauth2ProviderConfigInputSchema,
  type CustomOauth2ProviderConfigInput,
} from "./custom-oauth2-provider-config-input.js";
import {
  githubOauth2ProviderConfigInputSchema,
  type GithubOauth2ProviderConfigInput,
} from "./github-oauth2-provider-config-input.js";
import {
  googleOauth2ProviderConfigInputSchema,
  type GoogleOauth2ProviderConfigInput,
} from "./google-oauth2-provider-config-input.js";
import {
  includedOauth2ProviderConfigInputSchema,
  type IncludedOauth2ProviderConfigInput,
} from "./included-oauth2-provider-config-input.js";
import {
  linkedinOauth2ProviderConfigInputSchema,
  type LinkedinOauth2ProviderConfigInput,
} from "./linkedin-oauth2-provider-config-input.js";
import {
  microsoftOauth2ProviderConfigInputSchema,
  type MicrosoftOauth2ProviderConfigInput,
} from "./microsoft-oauth2-provider-config-input.js";
import {
  salesforceOauth2ProviderConfigInputSchema,
  type SalesforceOauth2ProviderConfigInput,
} from "./salesforce-oauth2-provider-config-input.js";
import {
  slackOauth2ProviderConfigInputSchema,
  type SlackOauth2ProviderConfigInput,
} from "./slack-oauth2-provider-config-input.js";

/** Exactly one member is set. */
export type Oauth2ProviderConfigInput = {
  customOauth2ProviderConfig?: CustomOauth2ProviderConfigInput;
  googleOauth2ProviderConfig?: GoogleOauth2ProviderConfigInput;
  githubOauth2ProviderConfig?: GithubOauth2ProviderConfigInput;
  slackOauth2ProviderConfig?: SlackOauth2ProviderConfigInput;
  salesforceOauth2ProviderConfig?: SalesforceOauth2ProviderConfigInput;
  microsoftOauth2ProviderConfig?: MicrosoftOauth2ProviderConfigInput;
  atlassianOauth2ProviderConfig?: AtlassianOauth2ProviderConfigInput;
  linkedinOauth2ProviderConfig?: LinkedinOauth2ProviderConfigInput;
  includedOauth2ProviderConfig?: IncludedOauth2ProviderConfigInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oauth2ProviderConfigInputSchema: Schema<Oauth2ProviderConfigInput> =
  s.object<Oauth2ProviderConfigInput>(
    {
      customOauth2ProviderConfig: s.optional(s.lazy(() => customOauth2ProviderConfigInputSchema)),
      googleOauth2ProviderConfig: s.optional(s.lazy(() => googleOauth2ProviderConfigInputSchema)),
      githubOauth2ProviderConfig: s.optional(s.lazy(() => githubOauth2ProviderConfigInputSchema)),
      slackOauth2ProviderConfig: s.optional(s.lazy(() => slackOauth2ProviderConfigInputSchema)),
      salesforceOauth2ProviderConfig: s.optional(s.lazy(() => salesforceOauth2ProviderConfigInputSchema)),
      microsoftOauth2ProviderConfig: s.optional(s.lazy(() => microsoftOauth2ProviderConfigInputSchema)),
      atlassianOauth2ProviderConfig: s.optional(s.lazy(() => atlassianOauth2ProviderConfigInputSchema)),
      linkedinOauth2ProviderConfig: s.optional(s.lazy(() => linkedinOauth2ProviderConfigInputSchema)),
      includedOauth2ProviderConfig: s.optional(s.lazy(() => includedOauth2ProviderConfigInputSchema)),
    },
    { additionalProperties: s.json() },
  );
