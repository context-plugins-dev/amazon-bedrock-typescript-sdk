import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OnBehalfOfAuthenticationConfig = {
  /**
   * The client authentication method to use during the on-behalf-of token exchange. The NO_CLIENT
   * option omits the clientId and clientSecret during the on-behalf-of token exchange with the
   * identity provider.
   *
   * @default "NO_CLIENT"
   */
  clientAuthenticationMethod?: "NO_CLIENT";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const onBehalfOfAuthenticationConfigSchema: Schema<OnBehalfOfAuthenticationConfig> =
  s.object<OnBehalfOfAuthenticationConfig>(
    {
      clientAuthenticationMethod: s.defaulted(s.literal("NO_CLIENT"), "NO_CLIENT"),
    },
    { additionalProperties: s.json() },
  );
