import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The content type for the actor token in the token exchange. */
export const ActorTokenContent = {
  None: "NONE",
  M2M: "M2M",
  AwsIamIdTokenJwt: "AWS_IAM_ID_TOKEN_JWT",
} as const;
export type ActorTokenContent = (typeof ActorTokenContent)[keyof typeof ActorTokenContent] | (string & {});

export const actorTokenContentSchema: EnumSchema<ActorTokenContent> =
  s.enumOf<ActorTokenContent>(ActorTokenContent);
