import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invocationInputMemberSchema, type InvocationInputMember } from "./invocation-input-member.js";

export type InlineAgentReturnControlPayload = {
  /**
   * A list of objects that contain information about the parameters and inputs that need to be sent
   * into the API operation or function, based on what the agent determines from its session with
   * the user.
   */
  invocationInputs?: InvocationInputMember[];
  /** The identifier of the action group invocation. */
  invocationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inlineAgentReturnControlPayloadSchema: Schema<InlineAgentReturnControlPayload> =
  s.object<InlineAgentReturnControlPayload>(
    {
      invocationInputs: s.optional(s.array(s.lazy(() => invocationInputMemberSchema))),
      invocationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
