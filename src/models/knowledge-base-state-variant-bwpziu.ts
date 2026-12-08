import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the agent uses the knowledge base or not when sending an InvokeAgent request.
 */
export const KnowledgeBaseStateVariantBwpziu = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type KnowledgeBaseStateVariantBwpziu =
  | (typeof KnowledgeBaseStateVariantBwpziu)[keyof typeof KnowledgeBaseStateVariantBwpziu]
  | (string & {});

export const knowledgeBaseStateVariantBwpziuSchema: EnumSchema<KnowledgeBaseStateVariantBwpziu> =
  s.enumOf<KnowledgeBaseStateVariantBwpziu>(KnowledgeBaseStateVariantBwpziu);
