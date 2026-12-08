import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultAmazonBedrockActiongroupsApi: (subPath: string) => UrlTemplate;
  defaultAmazonBedrockAdvancedPromptOptimizationJobsApi: (subPath: string) => UrlTemplate;
  secondary: (subPath: string) => UrlTemplate;
  defaultAmazonBedrockAsyncInvokeApi: (subPath: string) => UrlTemplate;
  defaultAmazonBedrockBlueprintsApi: (subPath: string) => UrlTemplate;
  defaultAmazonBedrockBrowserProfilesApi: (subPath: string) => UrlTemplate;
  secondaryAmazonBedrockOperationsApi: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://bedrock-agentcore.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAmazonBedrockActiongroupsApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://bedrock-agent.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAmazonBedrockAdvancedPromptOptimizationJobsApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://bedrock.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  secondary: {
    baseUrl: s.of(s.defaulted(s.string(), "https://bedrock-agent-runtime.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAmazonBedrockAsyncInvokeApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://bedrock-runtime.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAmazonBedrockBlueprintsApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://bedrock-data-automation.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAmazonBedrockBrowserProfilesApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://bedrock-agentcore-control.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  secondaryAmazonBedrockOperationsApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://bedrock-data-automation-runtime.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultAmazonBedrockActiongroupsApi: resolveBaseUrl(defaultAmazonBedrockActiongroupsApiServer(options)),
    defaultAmazonBedrockAdvancedPromptOptimizationJobsApi: resolveBaseUrl(
      defaultAmazonBedrockAdvancedPromptOptimizationJobsApiServer(options),
    ),
    secondary: resolveBaseUrl(secondaryServer(options)),
    defaultAmazonBedrockAsyncInvokeApi: resolveBaseUrl(defaultAmazonBedrockAsyncInvokeApiServer(options)),
    defaultAmazonBedrockBlueprintsApi: resolveBaseUrl(defaultAmazonBedrockBlueprintsApiServer(options)),
    defaultAmazonBedrockBrowserProfilesApi: resolveBaseUrl(
      defaultAmazonBedrockBrowserProfilesApiServer(options),
    ),
    secondaryAmazonBedrockOperationsApi: resolveBaseUrl(secondaryAmazonBedrockOperationsApiServer(options)),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultAmazonBedrockActiongroupsApi: (subPath) => ({
      baseUrl: base.defaultAmazonBedrockActiongroupsApi,
      subPath,
    }),
    defaultAmazonBedrockAdvancedPromptOptimizationJobsApi: (subPath) => ({
      baseUrl: base.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi,
      subPath,
    }),
    secondary: (subPath) => ({ baseUrl: base.secondary, subPath }),
    defaultAmazonBedrockAsyncInvokeApi: (subPath) => ({
      baseUrl: base.defaultAmazonBedrockAsyncInvokeApi,
      subPath,
    }),
    defaultAmazonBedrockBlueprintsApi: (subPath) => ({
      baseUrl: base.defaultAmazonBedrockBlueprintsApi,
      subPath,
    }),
    defaultAmazonBedrockBrowserProfilesApi: (subPath) => ({
      baseUrl: base.defaultAmazonBedrockBrowserProfilesApi,
      subPath,
    }),
    secondaryAmazonBedrockOperationsApi: (subPath) => ({
      baseUrl: base.secondaryAmazonBedrockOperationsApi,
      subPath,
    }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: { region: serverSchemas.default.region.decode(options.serverOptions?.default?.region) },
  };
}

function defaultAmazonBedrockActiongroupsApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAmazonBedrockActiongroupsApi.baseUrl.decode(
      options.serverOptions?.defaultAmazonBedrockActiongroupsApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAmazonBedrockActiongroupsApi.region.decode(
        options.serverOptions?.defaultAmazonBedrockActiongroupsApi?.region,
      ),
    },
  };
}

function defaultAmazonBedrockAdvancedPromptOptimizationJobsApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi.baseUrl.decode(
      options.serverOptions?.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi.region.decode(
        options.serverOptions?.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi?.region,
      ),
    },
  };
}

function secondaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.secondary.baseUrl.decode(options.serverOptions?.secondary?.baseUrl),
    variables: { region: serverSchemas.secondary.region.decode(options.serverOptions?.secondary?.region) },
  };
}

function defaultAmazonBedrockAsyncInvokeApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAmazonBedrockAsyncInvokeApi.baseUrl.decode(
      options.serverOptions?.defaultAmazonBedrockAsyncInvokeApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAmazonBedrockAsyncInvokeApi.region.decode(
        options.serverOptions?.defaultAmazonBedrockAsyncInvokeApi?.region,
      ),
    },
  };
}

function defaultAmazonBedrockBlueprintsApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAmazonBedrockBlueprintsApi.baseUrl.decode(
      options.serverOptions?.defaultAmazonBedrockBlueprintsApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAmazonBedrockBlueprintsApi.region.decode(
        options.serverOptions?.defaultAmazonBedrockBlueprintsApi?.region,
      ),
    },
  };
}

function defaultAmazonBedrockBrowserProfilesApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAmazonBedrockBrowserProfilesApi.baseUrl.decode(
      options.serverOptions?.defaultAmazonBedrockBrowserProfilesApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAmazonBedrockBrowserProfilesApi.region.decode(
        options.serverOptions?.defaultAmazonBedrockBrowserProfilesApi?.region,
      ),
    },
  };
}

function secondaryAmazonBedrockOperationsApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.secondaryAmazonBedrockOperationsApi.baseUrl.decode(
      options.serverOptions?.secondaryAmazonBedrockOperationsApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.secondaryAmazonBedrockOperationsApi.region.decode(
        options.serverOptions?.secondaryAmazonBedrockOperationsApi?.region,
      ),
    },
  };
}
