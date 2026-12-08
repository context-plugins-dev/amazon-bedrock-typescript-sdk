<!-- Generated file — do not edit; regenerated with the SDK. -->

# Evaluators — operations

Accessor: `client.evaluators` · Source: `src/resources/evaluators.ts` · 5 operations · Request and error types: namespace `Evaluators`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEvaluator

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createEvaluator(request?: Evaluators.CreateEvaluatorRequest, options?: RequestOptions): ApiPromise<CreateEvaluatorResponse, Evaluators.CreateEvaluatorError>`
- **Wire**: `POST /evaluators/create`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateEvaluatorResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Evaluators.CreateEvaluatorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Evaluators.CreateEvaluatorRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EvaluatorsCreateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EvaluatorsCreateRequest` | `evaluatorsCreateRequestSchema` | `src/models/evaluators-create-request.ts` |
| `CreateEvaluatorResponse` | `createEvaluatorResponseSchema` | `src/models/create-evaluator-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deleteEvaluator

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteEvaluator(request: Evaluators.DeleteEvaluatorRequest, options?: RequestOptions): ApiPromise<DeleteEvaluatorResponse, Evaluators.DeleteEvaluatorError>`
- **Wire**: `DELETE /evaluators/{evaluatorId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteEvaluatorResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Evaluators.DeleteEvaluatorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Evaluators.DeleteEvaluatorRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `evaluatorId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteEvaluatorResponse` | `deleteEvaluatorResponseSchema` | `src/models/delete-evaluator-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### getEvaluator

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getEvaluator(request: Evaluators.GetEvaluatorRequest, options?: RequestOptions): ApiPromise<GetEvaluatorResponse, Evaluators.GetEvaluatorError>`
- **Wire**: `GET /evaluators/{evaluatorId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEvaluatorResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Evaluators.GetEvaluatorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Evaluators.GetEvaluatorRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `evaluatorId` | `path` | `string` | yes |
| `includedData` | `query` | `IncludedData` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IncludedData` | `includedDataSchema` | `src/models/included-data.ts` |
| `GetEvaluatorResponse` | `getEvaluatorResponseSchema` | `src/models/get-evaluator-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listEvaluators

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listEvaluators(request?: Evaluators.ListEvaluatorsRequest, options?: RequestOptions): ApiPromise<ListEvaluatorsResponse, Evaluators.ListEvaluatorsError>`
- **Wire**: `POST /evaluators`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListEvaluatorsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Evaluators.ListEvaluatorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Evaluators.ListEvaluatorsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListEvaluatorsResponse` | `listEvaluatorsResponseSchema` | `src/models/list-evaluators-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### updateEvaluator

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateEvaluator(request: Evaluators.UpdateEvaluatorRequest, options?: RequestOptions): ApiPromise<UpdateEvaluatorResponse, Evaluators.UpdateEvaluatorError>`
- **Wire**: `PUT /evaluators/{evaluatorId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateEvaluatorResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Evaluators.UpdateEvaluatorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Evaluators.UpdateEvaluatorRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `evaluatorId` | `path` | `string` | yes |
| `body` | `body` | `EvaluatorsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EvaluatorsRequest` | `evaluatorsRequestSchema` | `src/models/evaluators-request.ts` |
| `UpdateEvaluatorResponse` | `updateEvaluatorResponseSchema` | `src/models/update-evaluator-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

