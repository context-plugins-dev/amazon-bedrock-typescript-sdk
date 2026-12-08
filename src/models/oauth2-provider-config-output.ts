import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  atlassianOauth2ProviderConfigOutputSchema,
  type AtlassianOauth2ProviderConfigOutput,
} from "./atlassian-oauth2-provider-config-output.js";
import {
  customOauth2ProviderConfigOutputSchema,
  type CustomOauth2ProviderConfigOutput,
} from "./custom-oauth2-provider-config-output.js";
import {
  githubOauth2ProviderConfigOutputSchema,
  type GithubOauth2ProviderConfigOutput,
} from "./github-oauth2-provider-config-output.js";
import {
  googleOauth2ProviderConfigOutputSchema,
  type GoogleOauth2ProviderConfigOutput,
} from "./google-oauth2-provider-config-output.js";
import {
  includedOauth2ProviderConfigOutputSchema,
  type IncludedOauth2ProviderConfigOutput,
} from "./included-oauth2-provider-config-output.js";
import {
  linkedinOauth2ProviderConfigOutputSchema,
  type LinkedinOauth2ProviderConfigOutput,
} from "./linkedin-oauth2-provider-config-output.js";
import {
  microsoftOauth2ProviderConfigOutputSchema,
  type MicrosoftOauth2ProviderConfigOutput,
} from "./microsoft-oauth2-provider-config-output.js";
import {
  salesforceOauth2ProviderConfigOutputSchema,
  type SalesforceOauth2ProviderConfigOutput,
} from "./salesforce-oauth2-provider-config-output.js";
import {
  slackOauth2ProviderConfigOutputSchema,
  type SlackOauth2ProviderConfigOutput,
} from "./slack-oauth2-provider-config-output.js";

/** Exactly one member is set. */
export type Oauth2ProviderConfigOutput = {
  customOauth2ProviderConfig?: CustomOauth2ProviderConfigOutput;
  googleOauth2ProviderConfig?: GoogleOauth2ProviderConfigOutput;
  githubOauth2ProviderConfig?: GithubOauth2ProviderConfigOutput;
  slackOauth2ProviderConfig?: SlackOauth2ProviderConfigOutput;
  salesforceOauth2ProviderConfig?: SalesforceOauth2ProviderConfigOutput;
  microsoftOauth2ProviderConfig?: MicrosoftOauth2ProviderConfigOutput;
  atlassianOauth2ProviderConfig?: AtlassianOauth2ProviderConfigOutput;
  linkedinOauth2ProviderConfig?: LinkedinOauth2ProviderConfigOutput;
  includedOauth2ProviderConfig?: IncludedOauth2ProviderConfigOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oauth2ProviderConfigOutputSchema: Schema<Oauth2ProviderConfigOutput> =
  s.object<Oauth2ProviderConfigOutput>(
    {
      customOauth2ProviderConfig: s.optional(s.lazy(() => customOauth2ProviderConfigOutputSchema)),
      googleOauth2ProviderConfig: s.optional(s.lazy(() => googleOauth2ProviderConfigOutputSchema)),
      githubOauth2ProviderConfig: s.optional(s.lazy(() => githubOauth2ProviderConfigOutputSchema)),
      slackOauth2ProviderConfig: s.optional(s.lazy(() => slackOauth2ProviderConfigOutputSchema)),
      salesforceOauth2ProviderConfig: s.optional(s.lazy(() => salesforceOauth2ProviderConfigOutputSchema)),
      microsoftOauth2ProviderConfig: s.optional(s.lazy(() => microsoftOauth2ProviderConfigOutputSchema)),
      atlassianOauth2ProviderConfig: s.optional(s.lazy(() => atlassianOauth2ProviderConfigOutputSchema)),
      linkedinOauth2ProviderConfig: s.optional(s.lazy(() => linkedinOauth2ProviderConfigOutputSchema)),
      includedOauth2ProviderConfig: s.optional(s.lazy(() => includedOauth2ProviderConfigOutputSchema)),
    },
    { additionalProperties: s.json() },
  );
