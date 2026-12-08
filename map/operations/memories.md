<!-- Generated file — do not edit; regenerated with the SDK. -->

# Memories — operations

Accessor: `client.memories` · Source: `src/resources/memories.ts` · 4 operations · Request and error types: namespace `Memories`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createMemory

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createMemory(request?: Memories.CreateMemoryRequest, options?: RequestOptions): ApiPromise<CreateMemoryOutput, Memories.CreateMemoryError>`
- **Wire**: `POST /memories/create`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateMemoryOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Memories.CreateMemoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"bedrockAgentcoreControlServiceException"` [500] `BedrockAgentcoreControlServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"bedrockAgentcoreControlThrottledException"` [429] `BedrockAgentcoreControlThrottledException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Memories.CreateMemoryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `MemoriesCreateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MemoriesCreateRequest` | `memoriesCreateRequestSchema` | `src/models/memories-create-request.ts` |
| `CreateMemoryOutput` | `createMemoryOutputSchema` | `src/models/create-memory-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `BedrockAgentcoreControlServiceException` | `bedrockAgentcoreControlServiceExceptionSchema` | `src/models/bedrock-agentcore-control-service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `BedrockAgentcoreControlThrottledException` | `bedrockAgentcoreControlThrottledExceptionSchema` | `src/models/bedrock-agentcore-control-throttled-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deleteAgentMemory

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteAgentMemory(request: Memories.DeleteAgentMemoryRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Memories.DeleteAgentMemoryError>`
- **Wire**: `DELETE /agents/{agentId}/agentAliases/{agentAliasId}/memories`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Memories.DeleteAgentMemoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badGatewayException"` [502] `BadGatewayException` · `"conflictException"` [409] `ConflictException` · `"dependencyFailedException"` [424] `DependencyFailedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [400] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Memories.DeleteAgentMemoryRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `agentAliasId` | `path` | `string` | yes |
| `memoryId` | `query` | `string` | no |
| `sessionId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DependencyFailedException` | `dependencyFailedExceptionSchema` | `src/models/dependency-failed-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getAgentMemory

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAgentMemory(request: Memories.GetAgentMemoryRequest, options?: RequestOptions): ApiPromise<GetAgentMemoryResponse, Memories.GetAgentMemoryError>`
- **Wire**: `GET /agents/{agentId}/agentAliases/{agentAliasId}/memories`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAgentMemoryResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Memories.GetAgentMemoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badGatewayException"` [502] `BadGatewayException` · `"conflictException"` [409] `ConflictException` · `"dependencyFailedException"` [424] `DependencyFailedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [400] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Memories.GetAgentMemoryRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `agentAliasId` | `path` | `string` | yes |
| `memoryType` | `query` | `MemoryType` | yes |
| `memoryId` | `query` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxItems` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MemoryType` | `memoryTypeSchema` | `src/models/memory-type.ts` |
| `GetAgentMemoryResponse` | `getAgentMemoryResponseSchema` | `src/models/get-agent-memory-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DependencyFailedException` | `dependencyFailedExceptionSchema` | `src/models/dependency-failed-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listMemories

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listMemories(request?: Memories.ListMemoriesRequest, options?: RequestOptions): ApiPromise<ListMemoriesOutput, Memories.ListMemoriesError>`
- **Wire**: `POST /memories/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListMemoriesOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Memories.ListMemoriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"bedrockAgentcoreControlServiceException"` [500] `BedrockAgentcoreControlServiceException` · `"bedrockAgentcoreControlThrottledException"` [429] `BedrockAgentcoreControlThrottledException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Memories.ListMemoriesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `MemoriesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MemoriesRequest` | `memoriesRequestSchema` | `src/models/memories-request.ts` |
| `ListMemoriesOutput` | `listMemoriesOutputSchema` | `src/models/list-memories-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `BedrockAgentcoreControlServiceException` | `bedrockAgentcoreControlServiceExceptionSchema` | `src/models/bedrock-agentcore-control-service-exception.ts` |
| `BedrockAgentcoreControlThrottledException` | `bedrockAgentcoreControlThrottledExceptionSchema` | `src/models/bedrock-agentcore-control-throttled-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

