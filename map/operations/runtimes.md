<!-- Generated file — do not edit; regenerated with the SDK. -->

# Runtimes — operations

Accessor: `client.runtimes` · Source: `src/resources/runtimes.ts` · 5 operations · Request and error types: namespace `Runtimes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAgentRuntime

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createAgentRuntime(request?: Runtimes.CreateAgentRuntimeRequest, options?: RequestOptions): ApiPromise<CreateAgentRuntimeResponse, Runtimes.CreateAgentRuntimeError>`
- **Wire**: `PUT /runtimes/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAgentRuntimeResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Runtimes.CreateAgentRuntimeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Runtimes.CreateAgentRuntimeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RuntimesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RuntimesRequest` | `runtimesRequestSchema` | `src/models/runtimes-request.ts` |
| `CreateAgentRuntimeResponse` | `createAgentRuntimeResponseSchema` | `src/models/create-agent-runtime-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deleteAgentRuntime

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteAgentRuntime(request: Runtimes.DeleteAgentRuntimeRequest, options?: RequestOptions): ApiPromise<DeleteAgentRuntimeResponse, Runtimes.DeleteAgentRuntimeError>`
- **Wire**: `DELETE /runtimes/{agentRuntimeId}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteAgentRuntimeResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Runtimes.DeleteAgentRuntimeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Runtimes.DeleteAgentRuntimeRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentRuntimeId` | `path` | `string` | yes |
| `version` | `query` | `string` | no |
| `clientToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteAgentRuntimeResponse` | `deleteAgentRuntimeResponseSchema` | `src/models/delete-agent-runtime-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getAgentRuntime

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAgentRuntime(request: Runtimes.GetAgentRuntimeRequest, options?: RequestOptions): ApiPromise<GetAgentRuntimeResponse, Runtimes.GetAgentRuntimeError>`
- **Wire**: `GET /runtimes/{agentRuntimeId}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAgentRuntimeResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Runtimes.GetAgentRuntimeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Runtimes.GetAgentRuntimeRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentRuntimeId` | `path` | `string` | yes |
| `version` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAgentRuntimeResponse` | `getAgentRuntimeResponseSchema` | `src/models/get-agent-runtime-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listAgentRuntimes

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAgentRuntimes(request?: Runtimes.ListAgentRuntimesRequest, options?: RequestOptions): ApiPromise<ListAgentRuntimesResponse, Runtimes.ListAgentRuntimesError>`
- **Wire**: `POST /runtimes/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAgentRuntimesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Runtimes.ListAgentRuntimesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Runtimes.ListAgentRuntimesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAgentRuntimesResponse` | `listAgentRuntimesResponseSchema` | `src/models/list-agent-runtimes-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### updateAgentRuntime

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateAgentRuntime(request: Runtimes.UpdateAgentRuntimeRequest, options?: RequestOptions): ApiPromise<UpdateAgentRuntimeResponse, Runtimes.UpdateAgentRuntimeError>`
- **Wire**: `PUT /runtimes/{agentRuntimeId}/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAgentRuntimeResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Runtimes.UpdateAgentRuntimeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Runtimes.UpdateAgentRuntimeRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentRuntimeId` | `path` | `string` | yes |
| `body` | `body` | `RuntimesRequestUpdateAgentRuntime` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RuntimesRequestUpdateAgentRuntime` | `runtimesRequestUpdateAgentRuntimeSchema` | `src/models/runtimes-request-update-agent-runtime.ts` |
| `UpdateAgentRuntimeResponse` | `updateAgentRuntimeResponseSchema` | `src/models/update-agent-runtime-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

