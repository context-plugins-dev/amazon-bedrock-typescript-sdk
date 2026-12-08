<!-- Generated file — do not edit; regenerated with the SDK. -->

# ConfigurationBundles — operations

Accessor: `client.configurationBundles` · Source: `src/resources/configuration-bundles.ts` · 5 operations · Request and error types: namespace `ConfigurationBundles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createConfigurationBundle

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createConfigurationBundle(request?: ConfigurationBundles.CreateConfigurationBundleRequest, options?: RequestOptions): ApiPromise<CreateConfigurationBundleResponse, ConfigurationBundles.CreateConfigurationBundleError>`
- **Wire**: `POST /configuration-bundles/create`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateConfigurationBundleResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ConfigurationBundles.CreateConfigurationBundleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConfigurationBundles.CreateConfigurationBundleRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ConfigurationBundlesCreateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfigurationBundlesCreateRequest` | `configurationBundlesCreateRequestSchema` | `src/models/configuration-bundles-create-request.ts` |
| `CreateConfigurationBundleResponse` | `createConfigurationBundleResponseSchema` | `src/models/create-configuration-bundle-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deleteConfigurationBundle

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteConfigurationBundle(request: ConfigurationBundles.DeleteConfigurationBundleRequest, options?: RequestOptions): ApiPromise<DeleteConfigurationBundleResponse, ConfigurationBundles.DeleteConfigurationBundleError>`
- **Wire**: `DELETE /configuration-bundles/{bundleId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteConfigurationBundleResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ConfigurationBundles.DeleteConfigurationBundleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConfigurationBundles.DeleteConfigurationBundleRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `bundleId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteConfigurationBundleResponse` | `deleteConfigurationBundleResponseSchema` | `src/models/delete-configuration-bundle-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### getConfigurationBundle

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getConfigurationBundle(request: ConfigurationBundles.GetConfigurationBundleRequest, options?: RequestOptions): ApiPromise<GetConfigurationBundleResponse, ConfigurationBundles.GetConfigurationBundleError>`
- **Wire**: `GET /configuration-bundles/{bundleId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetConfigurationBundleResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ConfigurationBundles.GetConfigurationBundleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConfigurationBundles.GetConfigurationBundleRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `bundleId` | `path` | `string` | yes |
| `branchName` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetConfigurationBundleResponse` | `getConfigurationBundleResponseSchema` | `src/models/get-configuration-bundle-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listConfigurationBundles

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listConfigurationBundles(request?: ConfigurationBundles.ListConfigurationBundlesRequest, options?: RequestOptions): ApiPromise<ListConfigurationBundlesResponse, ConfigurationBundles.ListConfigurationBundlesError>`
- **Wire**: `POST /configuration-bundles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListConfigurationBundlesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ConfigurationBundles.ListConfigurationBundlesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConfigurationBundles.ListConfigurationBundlesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListConfigurationBundlesResponse` | `listConfigurationBundlesResponseSchema` | `src/models/list-configuration-bundles-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### updateConfigurationBundle

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateConfigurationBundle(request: ConfigurationBundles.UpdateConfigurationBundleRequest, options?: RequestOptions): ApiPromise<UpdateConfigurationBundleResponse, ConfigurationBundles.UpdateConfigurationBundleError>`
- **Wire**: `PUT /configuration-bundles/{bundleId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateConfigurationBundleResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ConfigurationBundles.UpdateConfigurationBundleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConfigurationBundles.UpdateConfigurationBundleRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `bundleId` | `path` | `string` | yes |
| `body` | `body` | `ConfigurationBundlesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfigurationBundlesRequest` | `configurationBundlesRequestSchema` | `src/models/configuration-bundles-request.ts` |
| `UpdateConfigurationBundleResponse` | `updateConfigurationBundleResponseSchema` | `src/models/update-configuration-bundle-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

