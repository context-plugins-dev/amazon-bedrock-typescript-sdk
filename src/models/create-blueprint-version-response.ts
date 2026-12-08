import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blueprintSchema, type Blueprint } from "./blueprint.js";

export type CreateBlueprintVersionResponse = {
  blueprint: Blueprint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBlueprintVersionResponseSchema: Schema<CreateBlueprintVersionResponse> =
  s.object<CreateBlueprintVersionResponse>(
    {
      blueprint: blueprintSchema,
    },
    { additionalProperties: s.json() },
  );
