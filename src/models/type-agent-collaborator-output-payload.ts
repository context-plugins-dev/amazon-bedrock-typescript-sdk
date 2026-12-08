import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of output. */
export const TypeAgentCollaboratorOutputPayload = {
  Text: "TEXT",
  ReturnControl: "RETURN_CONTROL",
} as const;
export type TypeAgentCollaboratorOutputPayload =
  | (typeof TypeAgentCollaboratorOutputPayload)[keyof typeof TypeAgentCollaboratorOutputPayload]
  | (string & {});

export const typeAgentCollaboratorOutputPayloadSchema: EnumSchema<TypeAgentCollaboratorOutputPayload> =
  s.enumOf<TypeAgentCollaboratorOutputPayload>(TypeAgentCollaboratorOutputPayload);
