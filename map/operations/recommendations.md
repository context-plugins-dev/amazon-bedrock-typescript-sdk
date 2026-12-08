<!-- Generated file — do not edit; regenerated with the SDK. -->

# Recommendations — operations

Accessor: `client.recommendations` · Source: `src/resources/recommendations.ts` · 4 operations · Request and error types: namespace `Recommendations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteRecommendation

- **Signature**: `deleteRecommendation(request: Recommendations.DeleteRecommendationRequest, options?: RequestOptions): ApiPromise<DeleteRecommendationResponse, Recommendations.DeleteRecommendationError>`
- **Wire**: `DELETE /recommendations/{recommendationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteRecommendationResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Recommendations.DeleteRecommendationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recommendations.DeleteRecommendationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `recommendationId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteRecommendationResponse` | `deleteRecommendationResponseSchema` | `src/models/delete-recommendation-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### getRecommendation

- **Signature**: `getRecommendation(request: Recommendations.GetRecommendationRequest, options?: RequestOptions): ApiPromise<GetRecommendationResponse, Recommendations.GetRecommendationError>`
- **Wire**: `GET /recommendations/{recommendationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRecommendationResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Recommendations.GetRecommendationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recommendations.GetRecommendationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `recommendationId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRecommendationResponse` | `getRecommendationResponseSchema` | `src/models/get-recommendation-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### listRecommendations

- **Signature**: `listRecommendations(request?: Recommendations.ListRecommendationsRequest, options?: RequestOptions): ApiPromise<ListRecommendationsResponse, Recommendations.ListRecommendationsError>`
- **Wire**: `GET /recommendations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRecommendationsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Recommendations.ListRecommendationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recommendations.ListRecommendationsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `status` | `query` | `StatusListRecommendations` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListRecommendations` | `statusListRecommendationsSchema` | `src/models/status-list-recommendations.ts` |
| `ListRecommendationsResponse` | `listRecommendationsResponseSchema` | `src/models/list-recommendations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### startRecommendation

- **Signature**: `startRecommendation(request?: Recommendations.StartRecommendationRequest, options?: RequestOptions): ApiPromise<StartRecommendationResponse, Recommendations.StartRecommendationError>`
- **Wire**: `POST /recommendations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartRecommendationResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Recommendations.StartRecommendationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recommendations.StartRecommendationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RecommendationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecommendationsRequest` | `recommendationsRequestSchema` | `src/models/recommendations-request.ts` |
| `StartRecommendationResponse` | `startRecommendationResponseSchema` | `src/models/start-recommendation-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

