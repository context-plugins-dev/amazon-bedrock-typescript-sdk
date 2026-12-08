import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The scope of what is crawled for your URLs. You can choose to crawl only web pages that belong to
 * the same host or primary domain. For example, only web pages that contain the seed URL
 * "https://docs.aws.amazon.com/bedrock/latest/userguide/" and no other domains. You can choose to
 * include sub domains in addition to the host or primary domain. For example, web pages that
 * contain "aws.amazon.com" can also include sub domain "docs.aws.amazon.com".
 */
export const Scope = {
  HostOnly: "HOST_ONLY",
  Subdomains: "SUBDOMAINS",
} as const;
export type Scope = (typeof Scope)[keyof typeof Scope] | (string & {});

export const scopeSchema: EnumSchema<Scope> = s.enumOf<Scope>(Scope);
