import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scopeSchema, type Scope } from "./scope.js";
import { webCrawlerLimitsSchema, type WebCrawlerLimits } from "./web-crawler-limits.js";

export type WebCrawlerConfiguration = {
  crawlerLimits?: WebCrawlerLimits;
  /**
   * A list of one or more inclusion regular expression patterns to include certain URLs. If you
   * specify an inclusion and exclusion filter/pattern and both match a URL, the exclusion filter
   * takes precedence and the web content of the URL isn’t crawled.
   */
  inclusionFilters?: string[];
  /**
   * A list of one or more exclusion regular expression patterns to exclude certain URLs. If you
   * specify an inclusion and exclusion filter/pattern and both match a URL, the exclusion filter
   * takes precedence and the web content of the URL isn’t crawled.
   */
  exclusionFilters?: string[];
  /**
   * The scope of what is crawled for your URLs. You can choose to crawl only web pages that belong
   * to the same host or primary domain. For example, only web pages that contain the seed URL
   * "https://docs.aws.amazon.com/bedrock/latest/userguide/" and no other domains. You can choose to
   * include sub domains in addition to the host or primary domain. For example, web pages that
   * contain "aws.amazon.com" can also include sub domain "docs.aws.amazon.com".
   */
  scope?: Scope;
  /** Returns the user agent suffix for your web crawler. */
  userAgent?: string;
  /**
   * A string used for identifying the crawler or bot when it accesses a web server. The user agent
   * header value consists of the bedrockbot, UUID, and a user agent suffix for your crawler (if one
   * is provided). By default, it is set to bedrockbot_UUID. You can optionally append a custom
   * suffix to bedrockbot_UUID to allowlist a specific user agent permitted to access your source
   * URLs.
   */
  userAgentHeader?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webCrawlerConfigurationSchema: Schema<WebCrawlerConfiguration> =
  s.object<WebCrawlerConfiguration>(
    {
      crawlerLimits: s.optional(s.lazy(() => webCrawlerLimitsSchema)),
      inclusionFilters: s.optional(s.array(s.string())),
      exclusionFilters: s.optional(s.array(s.string())),
      scope: s.optional(s.lazy(() => scopeSchema)),
      userAgent: s.optional(s.string()),
      userAgentHeader: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
