<!-- Generated file — do not edit; regenerated with the SDK. -->

# Invocationsteps — operations

Accessor: `client.invocationsteps` · Source: `src/resources/invocationsteps.ts` · 3 operations · Request and error types: namespace `Invocationsteps`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getInvocationStep

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getInvocationStep(request: Invocationsteps.GetInvocationStepRequest, options?: RequestOptions): ApiPromise<GetInvocationStepResponse, Invocationsteps.GetInvocationStepError>`
- **Wire**: `POST /sessions/{sessionIdentifier}/invocationSteps/{invocationStepId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetInvocationStepResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Invocationsteps.GetInvocationStepError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Invocationsteps.GetInvocationStepRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `invocationStepId` | `path` | `string` | yes |
| `sessionIdentifier` | `path` | `string` | yes |
| `body` | `body` | `SessionsInvocationStepsRequestGetInvocationStep` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SessionsInvocationStepsRequestGetInvocationStep` | `sessionsInvocationStepsRequestGetInvocationStepSchema` | `src/models/sessions-invocation-steps-request-get-invocation-step.ts` |
| `GetInvocationStepResponse` | `getInvocationStepResponseSchema` | `src/models/get-invocation-step-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listInvocationSteps

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listInvocationSteps(request: Invocationsteps.ListInvocationStepsRequest, options?: RequestOptions): ApiPromise<ListInvocationStepsResponse, Invocationsteps.ListInvocationStepsError>`
- **Wire**: `POST /sessions/{sessionIdentifier}/invocationSteps/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListInvocationStepsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Invocationsteps.ListInvocationStepsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Invocationsteps.ListInvocationStepsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sessionIdentifier` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `body` | `body` | `SessionsInvocationStepsRequestListInvocationSteps` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SessionsInvocationStepsRequestListInvocationSteps` | `sessionsInvocationStepsRequestListInvocationStepsSchema` | `src/models/sessions-invocation-steps-request-list-invocation-steps.ts` |
| `ListInvocationStepsResponse` | `listInvocationStepsResponseSchema` | `src/models/list-invocation-steps-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### putInvocationStep

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putInvocationStep(request: Invocationsteps.PutInvocationStepRequest, options?: RequestOptions): ApiPromise<PutInvocationStepResponse, Invocationsteps.PutInvocationStepError>`
- **Wire**: `PUT /sessions/{sessionIdentifier}/invocationSteps/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutInvocationStepResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Invocationsteps.PutInvocationStepError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [400] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Invocationsteps.PutInvocationStepRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sessionIdentifier` | `path` | `string` | yes |
| `body` | `body` | `SessionsInvocationStepsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SessionsInvocationStepsRequest` | `sessionsInvocationStepsRequestSchema` | `src/models/sessions-invocation-steps-request.ts` |
| `PutInvocationStepResponse` | `putInvocationStepResponseSchema` | `src/models/put-invocation-step-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

