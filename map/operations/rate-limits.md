<!-- Generated file — do not edit; regenerated with the SDK. -->

# RateLimits — operations

Accessor: `client.rateLimits` · Source: `src/resources/rate-limits.ts` · 6 operations · Request and error types: namespace `RateLimits`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchPutGatewayRateLimits

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchPutGatewayRateLimits(request: RateLimits.BatchPutGatewayRateLimitsRequest, options?: RequestOptions): ApiPromise<BatchPutGatewayRateLimitsResponse, RateLimits.BatchPutGatewayRateLimitsError>`
- **Wire**: `PUT /gateways/{gatewayIdentifier}/rate-limits/batch`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchPutGatewayRateLimitsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `RateLimits.BatchPutGatewayRateLimitsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RateLimits.BatchPutGatewayRateLimitsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `gatewayIdentifier` | `path` | `string` | yes |
| `body` | `body` | `GatewaysRateLimitsBatchRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GatewaysRateLimitsBatchRequest` | `gatewaysRateLimitsBatchRequestSchema` | `src/models/gateways-rate-limits-batch-request.ts` |
| `BatchPutGatewayRateLimitsResponse` | `batchPutGatewayRateLimitsResponseSchema` | `src/models/batch-put-gateway-rate-limits-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### createGatewayRateLimit

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createGatewayRateLimit(request: RateLimits.CreateGatewayRateLimitRequest, options?: RequestOptions): ApiPromise<CreateGatewayRateLimitResponse, RateLimits.CreateGatewayRateLimitError>`
- **Wire**: `POST /gateways/{gatewayIdentifier}/rate-limits`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateGatewayRateLimitResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `RateLimits.CreateGatewayRateLimitError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RateLimits.CreateGatewayRateLimitRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `gatewayIdentifier` | `path` | `string` | yes |
| `body` | `body` | `GatewaysRateLimitsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GatewaysRateLimitsRequest` | `gatewaysRateLimitsRequestSchema` | `src/models/gateways-rate-limits-request.ts` |
| `CreateGatewayRateLimitResponse` | `createGatewayRateLimitResponseSchema` | `src/models/create-gateway-rate-limit-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deleteGatewayRateLimit

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteGatewayRateLimit(request: RateLimits.DeleteGatewayRateLimitRequest, options?: RequestOptions): ApiPromise<DeleteGatewayRateLimitResponse, RateLimits.DeleteGatewayRateLimitError>`
- **Wire**: `DELETE /gateways/{gatewayIdentifier}/rate-limits/{rateLimitId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteGatewayRateLimitResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `RateLimits.DeleteGatewayRateLimitError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RateLimits.DeleteGatewayRateLimitRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `gatewayIdentifier` | `path` | `string` | yes |
| `rateLimitId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteGatewayRateLimitResponse` | `deleteGatewayRateLimitResponseSchema` | `src/models/delete-gateway-rate-limit-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### getGatewayRateLimit

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getGatewayRateLimit(request: RateLimits.GetGatewayRateLimitRequest, options?: RequestOptions): ApiPromise<GetGatewayRateLimitResponse, RateLimits.GetGatewayRateLimitError>`
- **Wire**: `GET /gateways/{gatewayIdentifier}/rate-limits/{rateLimitId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetGatewayRateLimitResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `RateLimits.GetGatewayRateLimitError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RateLimits.GetGatewayRateLimitRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `gatewayIdentifier` | `path` | `string` | yes |
| `rateLimitId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetGatewayRateLimitResponse` | `getGatewayRateLimitResponseSchema` | `src/models/get-gateway-rate-limit-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listGatewayRateLimits

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listGatewayRateLimits(request: RateLimits.ListGatewayRateLimitsRequest, options?: RequestOptions): ApiPromise<ListGatewayRateLimitsResponse, RateLimits.ListGatewayRateLimitsError>`
- **Wire**: `GET /gateways/{gatewayIdentifier}/rate-limits`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListGatewayRateLimitsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `RateLimits.ListGatewayRateLimitsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RateLimits.ListGatewayRateLimitsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `gatewayIdentifier` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListGatewayRateLimitsResponse` | `listGatewayRateLimitsResponseSchema` | `src/models/list-gateway-rate-limits-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### updateGatewayRateLimit

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateGatewayRateLimit(request: RateLimits.UpdateGatewayRateLimitRequest, options?: RequestOptions): ApiPromise<UpdateGatewayRateLimitResponse, RateLimits.UpdateGatewayRateLimitError>`
- **Wire**: `PATCH /gateways/{gatewayIdentifier}/rate-limits/{rateLimitId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateGatewayRateLimitResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `RateLimits.UpdateGatewayRateLimitError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RateLimits.UpdateGatewayRateLimitRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `gatewayIdentifier` | `path` | `string` | yes |
| `rateLimitId` | `path` | `string` | yes |
| `body` | `body` | `GatewaysRateLimitsRequestUpdateGatewayRateLimit` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GatewaysRateLimitsRequestUpdateGatewayRateLimit` | `gatewaysRateLimitsRequestUpdateGatewayRateLimitSchema` | `src/models/gateways-rate-limits-request-update-gateway-rate-limit.ts` |
| `UpdateGatewayRateLimitResponse` | `updateGatewayRateLimitResponseSchema` | `src/models/update-gateway-rate-limit-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

