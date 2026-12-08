<!-- Generated file — do not edit; regenerated with the SDK. -->

# Evaluations — operations

Accessor: `client.evaluations` · Source: `src/resources/evaluations.ts` · 5 operations · Request and error types: namespace `Evaluations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteBatchEvaluation

- **Signature**: `deleteBatchEvaluation(request: Evaluations.DeleteBatchEvaluationRequest, options?: RequestOptions): ApiPromise<DeleteBatchEvaluationResponse, Evaluations.DeleteBatchEvaluationError>`
- **Wire**: `DELETE /evaluations/batch-evaluate/{batchEvaluationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteBatchEvaluationResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Evaluations.DeleteBatchEvaluationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Evaluations.DeleteBatchEvaluationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `batchEvaluationId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteBatchEvaluationResponse` | `deleteBatchEvaluationResponseSchema` | `src/models/delete-batch-evaluation-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### evaluate

- **Signature**: `evaluate(request: Evaluations.EvaluateRequest, options?: RequestOptions): ApiPromise<EvaluateResponse, Evaluations.EvaluateError>`
- **Wire**: `POST /evaluations/evaluate/{evaluatorId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EvaluateResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Evaluations.EvaluateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Evaluations.EvaluateRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `evaluatorId` | `path` | `string` | yes |
| `body` | `body` | `EvaluationsEvaluateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EvaluationsEvaluateRequest` | `evaluationsEvaluateRequestSchema` | `src/models/evaluations-evaluate-request.ts` |
| `EvaluateResponse` | `evaluateResponseSchema` | `src/models/evaluate-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### getBatchEvaluation

- **Signature**: `getBatchEvaluation(request: Evaluations.GetBatchEvaluationRequest, options?: RequestOptions): ApiPromise<GetBatchEvaluationResponse, Evaluations.GetBatchEvaluationError>`
- **Wire**: `GET /evaluations/batch-evaluate/{batchEvaluationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetBatchEvaluationResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Evaluations.GetBatchEvaluationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Evaluations.GetBatchEvaluationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `batchEvaluationId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetBatchEvaluationResponse` | `getBatchEvaluationResponseSchema` | `src/models/get-batch-evaluation-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### listBatchEvaluations

- **Signature**: `listBatchEvaluations(request?: Evaluations.ListBatchEvaluationsRequest, options?: RequestOptions): ApiPromise<ListBatchEvaluationsResponse, Evaluations.ListBatchEvaluationsError>`
- **Wire**: `GET /evaluations/batch-evaluate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListBatchEvaluationsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Evaluations.ListBatchEvaluationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Evaluations.ListBatchEvaluationsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListBatchEvaluationsResponse` | `listBatchEvaluationsResponseSchema` | `src/models/list-batch-evaluations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### startBatchEvaluation

- **Signature**: `startBatchEvaluation(request?: Evaluations.StartBatchEvaluationRequest, options?: RequestOptions): ApiPromise<StartBatchEvaluationResponse, Evaluations.StartBatchEvaluationError>`
- **Wire**: `POST /evaluations/batch-evaluate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartBatchEvaluationResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Evaluations.StartBatchEvaluationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Evaluations.StartBatchEvaluationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EvaluationsBatchEvaluateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EvaluationsBatchEvaluateRequest` | `evaluationsBatchEvaluateRequestSchema` | `src/models/evaluations-batch-evaluate-request.ts` |
| `StartBatchEvaluationResponse` | `startBatchEvaluationResponseSchema` | `src/models/start-batch-evaluation-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

