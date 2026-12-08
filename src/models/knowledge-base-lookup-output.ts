import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metadataSchema, type Metadata } from "./metadata.js";
import { retrievedReferenceSchema, type RetrievedReference } from "./retrieved-reference.js";

export type KnowledgeBaseLookupOutput = {
  /** Contains metadata about the sources cited for the generated response. */
  retrievedReferences?: RetrievedReference[];
  metadata?: Metadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgeBaseLookupOutputSchema: Schema<KnowledgeBaseLookupOutput> =
  s.object<KnowledgeBaseLookupOutput>(
    {
      retrievedReferences: s.optional(s.array(s.lazy(() => retrievedReferenceSchema))),
      metadata: s.optional(s.lazy(() => metadataSchema)),
    },
    { additionalProperties: s.json() },
  );
