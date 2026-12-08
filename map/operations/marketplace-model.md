<!-- Generated file — do not edit; regenerated with the SDK. -->

# MarketplaceModel — operations

Accessor: `client.marketplaceModel` · Source: `src/resources/marketplace-model.ts` · 5 operations · Request and error types: namespace `MarketplaceModel`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createMarketplaceModelEndpoint

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createMarketplaceModelEndpoint(request?: MarketplaceModel.CreateMarketplaceModelEndpointRequest, options?: RequestOptions): ApiPromise<CreateMarketplaceModelEndpointResponse, MarketplaceModel.CreateMarketplaceModelEndpointError>`
- **Wire**: `POST /marketplace-model/endpoints`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateMarketplaceModelEndpointResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `MarketplaceModel.CreateMarketplaceModelEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MarketplaceModel.CreateMarketplaceModelEndpointRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `MarketplaceModelEndpointsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MarketplaceModelEndpointsRequest` | `marketplaceModelEndpointsRequestSchema` | `src/models/marketplace-model-endpoints-request.ts` |
| `CreateMarketplaceModelEndpointResponse` | `createMarketplaceModelEndpointResponseSchema` | `src/models/create-marketplace-model-endpoint-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteMarketplaceModelEndpoint

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteMarketplaceModelEndpoint(request: MarketplaceModel.DeleteMarketplaceModelEndpointRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, MarketplaceModel.DeleteMarketplaceModelEndpointError>`
- **Wire**: `DELETE /marketplace-model/endpoints/{endpointArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `MarketplaceModel.DeleteMarketplaceModelEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MarketplaceModel.DeleteMarketplaceModelEndpointRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `endpointArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getMarketplaceModelEndpoint

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getMarketplaceModelEndpoint(request: MarketplaceModel.GetMarketplaceModelEndpointRequest, options?: RequestOptions): ApiPromise<GetMarketplaceModelEndpointResponse, MarketplaceModel.GetMarketplaceModelEndpointError>`
- **Wire**: `GET /marketplace-model/endpoints/{endpointArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetMarketplaceModelEndpointResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `MarketplaceModel.GetMarketplaceModelEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MarketplaceModel.GetMarketplaceModelEndpointRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `endpointArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetMarketplaceModelEndpointResponse` | `getMarketplaceModelEndpointResponseSchema` | `src/models/get-marketplace-model-endpoint-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listMarketplaceModelEndpoints

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listMarketplaceModelEndpoints(request?: MarketplaceModel.ListMarketplaceModelEndpointsRequest, options?: RequestOptions): ApiPromise<ListMarketplaceModelEndpointsResponse, MarketplaceModel.ListMarketplaceModelEndpointsError>`
- **Wire**: `GET /marketplace-model/endpoints`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListMarketplaceModelEndpointsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `MarketplaceModel.ListMarketplaceModelEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MarketplaceModel.ListMarketplaceModelEndpointsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `modelSourceIdentifier` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListMarketplaceModelEndpointsResponse` | `listMarketplaceModelEndpointsResponseSchema` | `src/models/list-marketplace-model-endpoints-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateMarketplaceModelEndpoint

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateMarketplaceModelEndpoint(request: MarketplaceModel.UpdateMarketplaceModelEndpointRequest, options?: RequestOptions): ApiPromise<UpdateMarketplaceModelEndpointResponse, MarketplaceModel.UpdateMarketplaceModelEndpointError>`
- **Wire**: `PATCH /marketplace-model/endpoints/{endpointArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateMarketplaceModelEndpointResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `MarketplaceModel.UpdateMarketplaceModelEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MarketplaceModel.UpdateMarketplaceModelEndpointRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `endpointArn` | `path` | `string` | yes |
| `body` | `body` | `MarketplaceModelEndpointsRequestUpdateMarketplaceModelEndpoint` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MarketplaceModelEndpointsRequestUpdateMarketplaceModelEndpoint` | `marketplaceModelEndpointsRequestUpdateMarketplaceModelEndpointSchema` | `src/models/marketplace-model-endpoints-request-update-marketplace-model-endpoint.ts` |
| `UpdateMarketplaceModelEndpointResponse` | `updateMarketplaceModelEndpointResponseSchema` | `src/models/update-marketplace-model-endpoint-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

