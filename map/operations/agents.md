<!-- Generated file — do not edit; regenerated with the SDK. -->

# Agents — operations

Accessor: `client.agents` · Source: `src/resources/agents.ts` · 7 operations · Request and error types: namespace `Agents`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAgent

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createAgent(request?: Agents.CreateAgentRequest, options?: RequestOptions): ApiPromise<CreateAgentResponse, Agents.CreateAgentError>`
- **Wire**: `PUT /agents/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAgentResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Agents.CreateAgentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Agents.CreateAgentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AgentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentsRequest` | `agentsRequestSchema` | `src/models/agents-request.ts` |
| `CreateAgentResponse` | `createAgentResponseSchema` | `src/models/create-agent-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### deleteAgent

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteAgent(request: Agents.DeleteAgentRequest, options?: RequestOptions): ApiPromise<DeleteAgentResponse, Agents.DeleteAgentError>`
- **Wire**: `DELETE /agents/{agentId}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteAgentResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Agents.DeleteAgentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Agents.DeleteAgentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `skipResourceInUseCheck` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteAgentResponse` | `deleteAgentResponseSchema` | `src/models/delete-agent-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### getAgent

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAgent(request: Agents.GetAgentRequest, options?: RequestOptions): ApiPromise<GetAgentResponse, Agents.GetAgentError>`
- **Wire**: `GET /agents/{agentId}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAgentResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Agents.GetAgentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Agents.GetAgentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAgentResponse` | `getAgentResponseSchema` | `src/models/get-agent-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### invokeInlineAgent

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `invokeInlineAgent(request: Agents.InvokeInlineAgentRequest, options?: RequestOptions): ApiPromise<InvokeInlineAgentResponse, Agents.InvokeInlineAgentError>`
- **Wire**: `POST /agents/{sessionId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InvokeInlineAgentResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Agents.InvokeInlineAgentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badGatewayException"` [502] `BadGatewayException` · `"conflictException"` [409] `ConflictException` · `"dependencyFailedException"` [424] `DependencyFailedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [400] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Agents.InvokeInlineAgentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sessionId` | `path` | `string` | yes |
| `body` | `body` | `AgentsRequestInvokeInlineAgent` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentsRequestInvokeInlineAgent` | `agentsRequestInvokeInlineAgentSchema` | `src/models/agents-request-invoke-inline-agent.ts` |
| `InvokeInlineAgentResponse` | `invokeInlineAgentResponseSchema` | `src/models/invoke-inline-agent-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DependencyFailedException` | `dependencyFailedExceptionSchema` | `src/models/dependency-failed-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listAgents

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAgents(request?: Agents.ListAgentsRequest, options?: RequestOptions): ApiPromise<ListAgentsResponse, Agents.ListAgentsError>`
- **Wire**: `POST /agents/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAgentsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Agents.ListAgentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Agents.ListAgentsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AgentsRequestListAgents` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentsRequestListAgents` | `agentsRequestListAgentsSchema` | `src/models/agents-request-list-agents.ts` |
| `ListAgentsResponse` | `listAgentsResponseSchema` | `src/models/list-agents-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### prepareAgent

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `prepareAgent(request: Agents.PrepareAgentRequest, options?: RequestOptions): ApiPromise<PrepareAgentResponse, Agents.PrepareAgentError>`
- **Wire**: `POST /agents/{agentId}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PrepareAgentResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Agents.PrepareAgentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Agents.PrepareAgentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `PrepareAgentResponse` | `prepareAgentResponseSchema` | `src/models/prepare-agent-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### updateAgent

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateAgent(request: Agents.UpdateAgentRequest, options?: RequestOptions): ApiPromise<UpdateAgentResponse, Agents.UpdateAgentError>`
- **Wire**: `PUT /agents/{agentId}/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAgentResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Agents.UpdateAgentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Agents.UpdateAgentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentId` | `path` | `string` | yes |
| `body` | `body` | `AgentsRequestUpdateAgent` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentsRequestUpdateAgent` | `agentsRequestUpdateAgentSchema` | `src/models/agents-request-update-agent.ts` |
| `UpdateAgentResponse` | `updateAgentResponseSchema` | `src/models/update-agent-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

