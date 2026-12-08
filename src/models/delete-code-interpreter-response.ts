import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteCodeInterpreterResponseSchema,
  type StatusDeleteCodeInterpreterResponse,
} from "./status-delete-code-interpreter-response.js";

export type DeleteCodeInterpreterResponse = {
  /** The unique identifier of the deleted code interpreter. */
  codeInterpreterId: string;
  /** The current status of the code interpreter deletion. */
  status: StatusDeleteCodeInterpreterResponse;
  /** The timestamp when the code interpreter was last updated. */
  lastUpdatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCodeInterpreterResponseSchema: Schema<DeleteCodeInterpreterResponse> =
  s.object<DeleteCodeInterpreterResponse>(
    {
      codeInterpreterId: s.string(),
      status: statusDeleteCodeInterpreterResponseSchema,
      lastUpdatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
