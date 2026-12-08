<!-- Generated file — do not edit; regenerated with the SDK. -->

# Agentaliases — operations

Accessor: `client.agentaliases` · Source: `src/resources/agentaliases.ts` · 5 operations · Request and error types: namespace `Agentaliases`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAgentAlias

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createAgentAlias(request: Agentaliases.CreateAgentAliasRequest, options?: RequestOptions): ApiPromise<CreateAgentAliasResponse, Agentaliases.CreateAgentAliasError>`
- **Wire**: `PUT /agents/{agentId}/agentaliases/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAgentAliasResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Agentaliases.CreateAgentAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Agentaliases.CreateAgentAliasRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `body` | `body` | `AgentsAgentaliasesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentsAgentaliasesRequest` | `agentsAgentaliasesRequestSchema` | `src/models/agents-agentaliases-request.ts` |
| `CreateAgentAliasResponse` | `createAgentAliasResponseSchema` | `src/models/create-agent-alias-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### deleteAgentAlias

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteAgentAlias(request: Agentaliases.DeleteAgentAliasRequest, options?: RequestOptions): ApiPromise<DeleteAgentAliasResponse, Agentaliases.DeleteAgentAliasError>`
- **Wire**: `DELETE /agents/{agentId}/agentaliases/{agentAliasId}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteAgentAliasResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Agentaliases.DeleteAgentAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Agentaliases.DeleteAgentAliasRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `agentAliasId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteAgentAliasResponse` | `deleteAgentAliasResponseSchema` | `src/models/delete-agent-alias-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### getAgentAlias

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAgentAlias(request: Agentaliases.GetAgentAliasRequest, options?: RequestOptions): ApiPromise<GetAgentAliasResponse, Agentaliases.GetAgentAliasError>`
- **Wire**: `GET /agents/{agentId}/agentaliases/{agentAliasId}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAgentAliasResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Agentaliases.GetAgentAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Agentaliases.GetAgentAliasRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `agentAliasId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAgentAliasResponse` | `getAgentAliasResponseSchema` | `src/models/get-agent-alias-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### listAgentAliases

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAgentAliases(request: Agentaliases.ListAgentAliasesRequest, options?: RequestOptions): ApiPromise<ListAgentAliasesResponse, Agentaliases.ListAgentAliasesError>`
- **Wire**: `POST /agents/{agentId}/agentaliases/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAgentAliasesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Agentaliases.ListAgentAliasesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Agentaliases.ListAgentAliasesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `body` | `body` | `AgentsAgentaliasesRequestListAgentAliases` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentsAgentaliasesRequestListAgentAliases` | `agentsAgentaliasesRequestListAgentAliasesSchema` | `src/models/agents-agentaliases-request-list-agent-aliases.ts` |
| `ListAgentAliasesResponse` | `listAgentAliasesResponseSchema` | `src/models/list-agent-aliases-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### updateAgentAlias

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateAgentAlias(request: Agentaliases.UpdateAgentAliasRequest, options?: RequestOptions): ApiPromise<UpdateAgentAliasResponse, Agentaliases.UpdateAgentAliasError>`
- **Wire**: `PUT /agents/{agentId}/agentaliases/{agentAliasId}/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAgentAliasResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Agentaliases.UpdateAgentAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Agentaliases.UpdateAgentAliasRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `agentAliasId` | `path` | `string` | yes |
| `body` | `body` | `AgentsAgentaliasesRequestUpdateAgentAlias` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentsAgentaliasesRequestUpdateAgentAlias` | `agentsAgentaliasesRequestUpdateAgentAliasSchema` | `src/models/agents-agentaliases-request-update-agent-alias.ts` |
| `UpdateAgentAliasResponse` | `updateAgentAliasResponseSchema` | `src/models/update-agent-alias-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

