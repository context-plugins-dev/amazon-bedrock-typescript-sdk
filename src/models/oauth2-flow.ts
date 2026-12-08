import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of flow to be performed. */
export const Oauth2Flow = {
  UserFederation: "USER_FEDERATION",
  M2M: "M2M",
  OnBehalfOfTokenExchange: "ON_BEHALF_OF_TOKEN_EXCHANGE",
} as const;
export type Oauth2Flow = (typeof Oauth2Flow)[keyof typeof Oauth2Flow] | (string & {});

export const oauth2FlowSchema: EnumSchema<Oauth2Flow> = s.enumOf<Oauth2Flow>(Oauth2Flow);
