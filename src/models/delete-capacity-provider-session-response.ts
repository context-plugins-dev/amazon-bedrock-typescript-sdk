import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteCapacityProviderSessionResponseSchema,
  type StatusDeleteCapacityProviderSessionResponse,
} from "./status-delete-capacity-provider-session-response.js";

export type DeleteCapacityProviderSessionResponse = {
  /**
   * The Amazon Resource Name (ARN) of the capacity provider associated with the deleted session.
   */
  capacityProviderArn: string;
  /** The unique identifier of the deleted capacity provider session. */
  sessionId: string;
  /**
   * The current status of the capacity provider session. When the status is Deleting, the session
   * is being deleted and is not available. When the status is Deleted, the session is no longer
   * available.
   */
  status: StatusDeleteCapacityProviderSessionResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCapacityProviderSessionResponseSchema: Schema<DeleteCapacityProviderSessionResponse> =
  s.object<DeleteCapacityProviderSessionResponse>(
    {
      capacityProviderArn: s.string(),
      sessionId: s.string(),
      status: statusDeleteCapacityProviderSessionResponseSchema,
    },
    { additionalProperties: s.json() },
  );
