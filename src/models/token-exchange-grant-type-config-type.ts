import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actorTokenContentSchema, type ActorTokenContent } from "./actor-token-content.js";

export type TokenExchangeGrantTypeConfigType = {
  /** The content type for the actor token in the token exchange. */
  actorTokenContent: ActorTokenContent;
  /** The scopes for the actor token. Only valid when actorTokenContent is M2M. */
  actorTokenScopes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tokenExchangeGrantTypeConfigTypeSchema: Schema<TokenExchangeGrantTypeConfigType> =
  s.object<TokenExchangeGrantTypeConfigType>(
    {
      actorTokenContent: actorTokenContentSchema,
      actorTokenScopes: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
