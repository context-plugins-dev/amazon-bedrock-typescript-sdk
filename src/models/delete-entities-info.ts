import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteEntitiesInfo = {
  entityIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteEntitiesInfoSchema: Schema<DeleteEntitiesInfo> = s.object<DeleteEntitiesInfo>(
  {
    entityIds: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
