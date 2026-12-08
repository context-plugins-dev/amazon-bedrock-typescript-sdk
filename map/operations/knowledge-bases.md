<!-- Generated file — do not edit; regenerated with the SDK. -->

# KnowledgeBases — operations

Accessor: `client.knowledgeBases` · Source: `src/resources/knowledge-bases.ts` · 10 operations · Request and error types: namespace `KnowledgeBases`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateAgentKnowledgeBase

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `associateAgentKnowledgeBase(request: KnowledgeBases.AssociateAgentKnowledgeBaseRequest, options?: RequestOptions): ApiPromise<AssociateAgentKnowledgeBaseResponse, KnowledgeBases.AssociateAgentKnowledgeBaseError>`
- **Wire**: `PUT /agents/{agentId}/agentversions/{agentVersion}/knowledgebases/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociateAgentKnowledgeBaseResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `KnowledgeBases.AssociateAgentKnowledgeBaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KnowledgeBases.AssociateAgentKnowledgeBaseRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `agentVersion` | `path` | `string` | yes |
| `body` | `body` | `AgentsAgentversionsKnowledgebasesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentsAgentversionsKnowledgebasesRequest` | `agentsAgentversionsKnowledgebasesRequestSchema` | `src/models/agents-agentversions-knowledgebases-request.ts` |
| `AssociateAgentKnowledgeBaseResponse` | `associateAgentKnowledgeBaseResponseSchema` | `src/models/associate-agent-knowledge-base-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### createKnowledgeBase

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createKnowledgeBase(request?: KnowledgeBases.CreateKnowledgeBaseRequest, options?: RequestOptions): ApiPromise<CreateKnowledgeBaseResponse, KnowledgeBases.CreateKnowledgeBaseError>`
- **Wire**: `PUT /knowledgebases/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateKnowledgeBaseResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `KnowledgeBases.CreateKnowledgeBaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KnowledgeBases.CreateKnowledgeBaseRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `KnowledgebasesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `KnowledgebasesRequest` | `knowledgebasesRequestSchema` | `src/models/knowledgebases-request.ts` |
| `CreateKnowledgeBaseResponse` | `createKnowledgeBaseResponseSchema` | `src/models/create-knowledge-base-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### deleteKnowledgeBase

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteKnowledgeBase(request: KnowledgeBases.DeleteKnowledgeBaseRequest, options?: RequestOptions): ApiPromise<DeleteKnowledgeBaseResponse, KnowledgeBases.DeleteKnowledgeBaseError>`
- **Wire**: `DELETE /knowledgebases/{knowledgeBaseId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteKnowledgeBaseResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `KnowledgeBases.DeleteKnowledgeBaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KnowledgeBases.DeleteKnowledgeBaseRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `knowledgeBaseId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteKnowledgeBaseResponse` | `deleteKnowledgeBaseResponseSchema` | `src/models/delete-knowledge-base-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### disassociateAgentKnowledgeBase

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disassociateAgentKnowledgeBase(request: KnowledgeBases.DisassociateAgentKnowledgeBaseRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, KnowledgeBases.DisassociateAgentKnowledgeBaseError>`
- **Wire**: `DELETE /agents/{agentId}/agentversions/{agentVersion}/knowledgebases/{knowledgeBaseId}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `KnowledgeBases.DisassociateAgentKnowledgeBaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KnowledgeBases.DisassociateAgentKnowledgeBaseRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `agentVersion` | `path` | `string` | yes |
| `knowledgeBaseId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### getAgentKnowledgeBase

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAgentKnowledgeBase(request: KnowledgeBases.GetAgentKnowledgeBaseRequest, options?: RequestOptions): ApiPromise<GetAgentKnowledgeBaseResponse, KnowledgeBases.GetAgentKnowledgeBaseError>`
- **Wire**: `GET /agents/{agentId}/agentversions/{agentVersion}/knowledgebases/{knowledgeBaseId}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAgentKnowledgeBaseResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `KnowledgeBases.GetAgentKnowledgeBaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KnowledgeBases.GetAgentKnowledgeBaseRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `agentVersion` | `path` | `string` | yes |
| `knowledgeBaseId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAgentKnowledgeBaseResponse` | `getAgentKnowledgeBaseResponseSchema` | `src/models/get-agent-knowledge-base-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### getKnowledgeBase

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getKnowledgeBase(request: KnowledgeBases.GetKnowledgeBaseRequest, options?: RequestOptions): ApiPromise<GetKnowledgeBaseResponse, KnowledgeBases.GetKnowledgeBaseError>`
- **Wire**: `GET /knowledgebases/{knowledgeBaseId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetKnowledgeBaseResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `KnowledgeBases.GetKnowledgeBaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KnowledgeBases.GetKnowledgeBaseRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `knowledgeBaseId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetKnowledgeBaseResponse` | `getKnowledgeBaseResponseSchema` | `src/models/get-knowledge-base-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### listAgentKnowledgeBases

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAgentKnowledgeBases(request: KnowledgeBases.ListAgentKnowledgeBasesRequest, options?: RequestOptions): ApiPromise<ListAgentKnowledgeBasesResponse, KnowledgeBases.ListAgentKnowledgeBasesError>`
- **Wire**: `POST /agents/{agentId}/agentversions/{agentVersion}/knowledgebases/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAgentKnowledgeBasesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `KnowledgeBases.ListAgentKnowledgeBasesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KnowledgeBases.ListAgentKnowledgeBasesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `agentVersion` | `path` | `string` | yes |
| `body` | `body` | `AgentsAgentversionsKnowledgebasesRequestListAgentKnowledgeBases` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentsAgentversionsKnowledgebasesRequestListAgentKnowledgeBases` | `agentsAgentversionsKnowledgebasesRequestListAgentKnowledgeBasesSchema` | `src/models/agents-agentversions-knowledgebases-request-list-agent-knowledge-bases.ts` |
| `ListAgentKnowledgeBasesResponse` | `listAgentKnowledgeBasesResponseSchema` | `src/models/list-agent-knowledge-bases-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### listKnowledgeBases

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listKnowledgeBases(request?: KnowledgeBases.ListKnowledgeBasesRequest, options?: RequestOptions): ApiPromise<ListKnowledgeBasesResponse, KnowledgeBases.ListKnowledgeBasesError>`
- **Wire**: `POST /knowledgebases/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListKnowledgeBasesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `KnowledgeBases.ListKnowledgeBasesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KnowledgeBases.ListKnowledgeBasesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `KnowledgebasesRequestListKnowledgeBases` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `KnowledgebasesRequestListKnowledgeBases` | `knowledgebasesRequestListKnowledgeBasesSchema` | `src/models/knowledgebases-request-list-knowledge-bases.ts` |
| `ListKnowledgeBasesResponse` | `listKnowledgeBasesResponseSchema` | `src/models/list-knowledge-bases-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### updateAgentKnowledgeBase

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateAgentKnowledgeBase(request: KnowledgeBases.UpdateAgentKnowledgeBaseRequest, options?: RequestOptions): ApiPromise<UpdateAgentKnowledgeBaseResponse, KnowledgeBases.UpdateAgentKnowledgeBaseError>`
- **Wire**: `PUT /agents/{agentId}/agentversions/{agentVersion}/knowledgebases/{knowledgeBaseId}/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAgentKnowledgeBaseResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `KnowledgeBases.UpdateAgentKnowledgeBaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KnowledgeBases.UpdateAgentKnowledgeBaseRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `agentVersion` | `path` | `string` | yes |
| `knowledgeBaseId` | `path` | `string` | yes |
| `body` | `body` | `AgentsAgentversionsKnowledgebasesKnowledgeBaseIdRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentsAgentversionsKnowledgebasesKnowledgeBaseIdRequest` | `agentsAgentversionsKnowledgebasesKnowledgeBaseIdRequestSchema` | `src/models/agents-agentversions-knowledgebases-knowledge-base-id-request.ts` |
| `UpdateAgentKnowledgeBaseResponse` | `updateAgentKnowledgeBaseResponseSchema` | `src/models/update-agent-knowledge-base-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### updateKnowledgeBase

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateKnowledgeBase(request: KnowledgeBases.UpdateKnowledgeBaseRequest, options?: RequestOptions): ApiPromise<UpdateKnowledgeBaseResponse, KnowledgeBases.UpdateKnowledgeBaseError>`
- **Wire**: `PUT /knowledgebases/{knowledgeBaseId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateKnowledgeBaseResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `KnowledgeBases.UpdateKnowledgeBaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `KnowledgeBases.UpdateKnowledgeBaseRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `knowledgeBaseId` | `path` | `string` | yes |
| `body` | `body` | `KnowledgebasesRequestUpdateKnowledgeBase` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `KnowledgebasesRequestUpdateKnowledgeBase` | `knowledgebasesRequestUpdateKnowledgeBaseSchema` | `src/models/knowledgebases-request-update-knowledge-base.ts` |
| `UpdateKnowledgeBaseResponse` | `updateKnowledgeBaseResponseSchema` | `src/models/update-knowledge-base-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

