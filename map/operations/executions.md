<!-- Generated file — do not edit; regenerated with the SDK. -->

# Executions — operations

Accessor: `client.executions` · Source: `src/resources/executions.ts` · 3 operations · Request and error types: namespace `Executions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getFlowExecution

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getFlowExecution(request: Executions.GetFlowExecutionRequest, options?: RequestOptions): ApiPromise<GetFlowExecutionResponse, Executions.GetFlowExecutionError>`
- **Wire**: `GET /flows/{flowIdentifier}/aliases/{flowAliasIdentifier}/executions/{executionIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetFlowExecutionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Executions.GetFlowExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Executions.GetFlowExecutionRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `flowIdentifier` | `path` | `string` | yes |
| `flowAliasIdentifier` | `path` | `string` | yes |
| `executionIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetFlowExecutionResponse` | `getFlowExecutionResponseSchema` | `src/models/get-flow-execution-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listFlowExecutions

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listFlowExecutions(request: Executions.ListFlowExecutionsRequest, options?: RequestOptions): ApiPromise<ListFlowExecutionsResponse, Executions.ListFlowExecutionsError>`
- **Wire**: `GET /flows/{flowIdentifier}/executions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListFlowExecutionsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Executions.ListFlowExecutionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Executions.ListFlowExecutionsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `flowIdentifier` | `path` | `string` | yes |
| `flowAliasIdentifier` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListFlowExecutionsResponse` | `listFlowExecutionsResponseSchema` | `src/models/list-flow-executions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startFlowExecution

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startFlowExecution(request: Executions.StartFlowExecutionRequest, options?: RequestOptions): ApiPromise<StartFlowExecutionResponse, Executions.StartFlowExecutionError>`
- **Wire**: `POST /flows/{flowIdentifier}/aliases/{flowAliasIdentifier}/executions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartFlowExecutionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Executions.StartFlowExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badGatewayException"` [502] `BadGatewayException` · `"conflictException"` [409] `ConflictException` · `"dependencyFailedException"` [424] `DependencyFailedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [400] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Executions.StartFlowExecutionRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `flowIdentifier` | `path` | `string` | yes |
| `flowAliasIdentifier` | `path` | `string` | yes |
| `body` | `body` | `FlowsAliasesExecutionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FlowsAliasesExecutionsRequest` | `flowsAliasesExecutionsRequestSchema` | `src/models/flows-aliases-executions-request.ts` |
| `StartFlowExecutionResponse` | `startFlowExecutionResponseSchema` | `src/models/start-flow-execution-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DependencyFailedException` | `dependencyFailedExceptionSchema` | `src/models/dependency-failed-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

