import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether to use the knowledge base or not when sending an InvokeAgent request. */
export const KnowledgeBaseState = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type KnowledgeBaseState = (typeof KnowledgeBaseState)[keyof typeof KnowledgeBaseState] | (string & {});

export const knowledgeBaseStateSchema: EnumSchema<KnowledgeBaseState> =
  s.enumOf<KnowledgeBaseState>(KnowledgeBaseState);
