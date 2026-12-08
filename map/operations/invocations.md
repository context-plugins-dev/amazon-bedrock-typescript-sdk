<!-- Generated file — do not edit; regenerated with the SDK. -->

# Invocations — operations

Accessor: `client.invocations` · Source: `src/resources/invocations.ts` · 4 operations · Request and error types: namespace `Invocations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createInvocation

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createInvocation(request: Invocations.CreateInvocationRequest, options?: RequestOptions): ApiPromise<CreateInvocationResponse, Invocations.CreateInvocationError>`
- **Wire**: `PUT /sessions/{sessionIdentifier}/invocations/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateInvocationResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Invocations.CreateInvocationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [400] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Invocations.CreateInvocationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sessionIdentifier` | `path` | `string` | yes |
| `body` | `body` | `SessionsInvocationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SessionsInvocationsRequest` | `sessionsInvocationsRequestSchema` | `src/models/sessions-invocations-request.ts` |
| `CreateInvocationResponse` | `createInvocationResponseSchema` | `src/models/create-invocation-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getAgentCard

- **Signature**: `getAgentCard(request: Invocations.GetAgentCardRequest, options?: RequestOptions): ApiPromise<GetAgentCardResponse, Invocations.GetAgentCardError>`
- **Wire**: `GET /runtimes/{agentRuntimeArn}/invocations/.well-known/agent-card.json`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAgentCardResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Invocations.GetAgentCardError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"retryableConflictException"` [409] `RetryableConflictException` · `"runtimeClientError"` [424] `RuntimeClientError` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Invocations.GetAgentCardRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `agentRuntimeArn` | `path` | — | `string` | yes |
| `qualifier` | `query` | — | `string` | no |
| `xAmznBedrockAgentCoreRuntimeSessionId` | `header` | `X-Amzn-Bedrock-AgentCore-Runtime-Session-Id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAgentCardResponse` | `getAgentCardResponseSchema` | `src/models/get-agent-card-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `RetryableConflictException` | `retryableConflictExceptionSchema` | `src/models/retryable-conflict-exception.ts` |
| `RuntimeClientError` | `runtimeClientErrorSchema` | `src/models/runtime-client-error.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### invokeAgentRuntime

- **Signature**: `invokeAgentRuntime(request: Invocations.InvokeAgentRuntimeRequest, options?: RequestOptions): ApiPromise<InvokeAgentRuntimeResponse, Invocations.InvokeAgentRuntimeError>`
- **Wire**: `POST /runtimes/{agentRuntimeArn}/invocations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON string. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InvokeAgentRuntimeResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Invocations.InvokeAgentRuntimeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"retryableConflictException"` [409] `RetryableConflictException` · `"runtimeClientError"` [424] `RuntimeClientError` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Invocations.InvokeAgentRuntimeRequest` (15):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `agentRuntimeArn` | `path` | — | `string` | yes |
| `qualifier` | `query` | — | `string` | no |
| `accountId` | `query` | — | `string` | no |
| `accept` | `header` | `Accept` | `string` | no |
| `mcpSessionId` | `header` | `Mcp-Session-Id` | `string` | no |
| `xAmznBedrockAgentCoreRuntimeSessionId` | `header` | `X-Amzn-Bedrock-AgentCore-Runtime-Session-Id` | `string` | no |
| `mcpProtocolVersion` | `header` | `Mcp-Protocol-Version` | `string` | no |
| `mcpMethod` | `header` | `Mcp-Method` | `string` | no |
| `mcpName` | `header` | `Mcp-Name` | `string` | no |
| `xAmznBedrockAgentCoreRuntimeUserId` | `header` | `X-Amzn-Bedrock-AgentCore-Runtime-User-Id` | `string` | no |
| `xAmznTraceId` | `header` | `X-Amzn-Trace-Id` | `string` | no |
| `traceparent` | `header` | — | `string` | no |
| `tracestate` | `header` | — | `string` | no |
| `baggage` | `header` | — | `string` | no |
| `body` | `body` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InvokeAgentRuntimeResponse` | `invokeAgentRuntimeResponseSchema` | `src/models/invoke-agent-runtime-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `RetryableConflictException` | `retryableConflictExceptionSchema` | `src/models/retryable-conflict-exception.ts` |
| `RuntimeClientError` | `runtimeClientErrorSchema` | `src/models/runtime-client-error.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### listInvocations

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listInvocations(request: Invocations.ListInvocationsRequest, options?: RequestOptions): ApiPromise<ListInvocationsResponse, Invocations.ListInvocationsError>`
- **Wire**: `POST /sessions/{sessionIdentifier}/invocations/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListInvocationsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Invocations.ListInvocationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Invocations.ListInvocationsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sessionIdentifier` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListInvocationsResponse` | `listInvocationsResponseSchema` | `src/models/list-invocations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

