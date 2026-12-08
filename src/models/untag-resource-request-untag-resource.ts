import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UntagResourceRequestUntagResource = {
  /** The Amazon Resource Name (ARN) of the resource to untag. */
  resourceArn: string;
  /** Tag keys of the tags to remove from the resource. */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const untagResourceRequestUntagResourceSchema: Schema<UntagResourceRequestUntagResource> =
  s.object<UntagResourceRequestUntagResource>(
    {
      resourceArn: s.string(),
      tagKeys: s.array(s.string()),
      _keysMap: {
        resourceArn: "resourceARN",
      },
    },
    { additionalProperties: s.json() },
  );
