import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type TagResourceRequestTagResource = {
  /** The Amazon Resource Name (ARN) of the resource to tag. */
  resourceArn: string;
  /** Tags to associate with the resource. */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagResourceRequestTagResourceSchema: Schema<TagResourceRequestTagResource> =
  s.object<TagResourceRequestTagResource>(
    {
      resourceArn: s.string(),
      tags: s.array(s.lazy(() => tagSchema)),
      _keysMap: {
        resourceArn: "resourceARN",
      },
    },
    { additionalProperties: s.json() },
  );
