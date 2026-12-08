import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deleteEntitiesInfoSchema, type DeleteEntitiesInfo } from "./delete-entities-info.js";
import { upsertEntityInfoSchema, type UpsertEntityInfo } from "./upsert-entity-info.js";

/** Exactly one member is set. */
export type InlinePayload = {
  upsertEntitiesInfo?: UpsertEntityInfo[];
  deleteEntitiesInfo?: DeleteEntitiesInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inlinePayloadSchema: Schema<InlinePayload> = s.object<InlinePayload>(
  {
    upsertEntitiesInfo: s.optional(s.array(s.lazy(() => upsertEntityInfoSchema))),
    deleteEntitiesInfo: s.optional(s.lazy(() => deleteEntitiesInfoSchema)),
  },
  { additionalProperties: s.json() },
);
