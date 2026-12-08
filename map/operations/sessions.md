<!-- Generated file — do not edit; regenerated with the SDK. -->

# Sessions — operations

Accessor: `client.sessions` · Source: `src/resources/sessions.ts` · 19 operations · Request and error types: namespace `Sessions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSession

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createSession(request?: Sessions.CreateSessionRequest, options?: RequestOptions): ApiPromise<CreateSessionResponse, Sessions.CreateSessionError>`
- **Wire**: `PUT /sessions/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSessionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Sessions.CreateSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"serviceQuotaExceededException"` [400] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sessions.CreateSessionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SessionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SessionsRequest` | `sessionsRequestSchema` | `src/models/sessions-request.ts` |
| `CreateSessionResponse` | `createSessionResponseSchema` | `src/models/create-session-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteCapacityProviderSession

- **Signature**: `deleteCapacityProviderSession(request: Sessions.DeleteCapacityProviderSessionRequest, options?: RequestOptions): ApiPromise<DeleteCapacityProviderSessionResponse, Sessions.DeleteCapacityProviderSessionError>`
- **Wire**: `DELETE /capacity-providers/{capacityProviderId}/sessions/{sessionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteCapacityProviderSessionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Sessions.DeleteCapacityProviderSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sessions.DeleteCapacityProviderSessionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `capacityProviderId` | `path` | `string` | yes |
| `sessionId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteCapacityProviderSessionResponse` | `deleteCapacityProviderSessionResponseSchema` | `src/models/delete-capacity-provider-session-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### deleteSession

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteSession(request: Sessions.DeleteSessionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Sessions.DeleteSessionError>`
- **Wire**: `DELETE /sessions/{sessionIdentifier}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Sessions.DeleteSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sessions.DeleteSessionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sessionIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### endSession

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `endSession(request: Sessions.EndSessionRequest, options?: RequestOptions): ApiPromise<EndSessionResponse, Sessions.EndSessionError>`
- **Wire**: `PATCH /sessions/{sessionIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EndSessionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Sessions.EndSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sessions.EndSessionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sessionIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EndSessionResponse` | `endSessionResponseSchema` | `src/models/end-session-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getBrowserSession

- **Signature**: `getBrowserSession(request: Sessions.GetBrowserSessionRequest, options?: RequestOptions): ApiPromise<GetBrowserSessionResponse, Sessions.GetBrowserSessionError>`
- **Wire**: `GET /browsers/{browserIdentifier}/sessions/get`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetBrowserSessionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Sessions.GetBrowserSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sessions.GetBrowserSessionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `browserIdentifier` | `path` | `string` | yes |
| `sessionId` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetBrowserSessionResponse` | `getBrowserSessionResponseSchema` | `src/models/get-browser-session-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### getCodeInterpreterSession

- **Signature**: `getCodeInterpreterSession(request: Sessions.GetCodeInterpreterSessionRequest, options?: RequestOptions): ApiPromise<GetCodeInterpreterSessionResponse, Sessions.GetCodeInterpreterSessionError>`
- **Wire**: `GET /code-interpreters/{codeInterpreterIdentifier}/sessions/get`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCodeInterpreterSessionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Sessions.GetCodeInterpreterSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sessions.GetCodeInterpreterSessionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `codeInterpreterIdentifier` | `path` | `string` | yes |
| `sessionId` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCodeInterpreterSessionResponse` | `getCodeInterpreterSessionResponseSchema` | `src/models/get-code-interpreter-session-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### getSession

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getSession(request: Sessions.GetSessionRequest, options?: RequestOptions): ApiPromise<GetSessionResponse, Sessions.GetSessionError>`
- **Wire**: `GET /sessions/{sessionIdentifier}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSessionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Sessions.GetSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sessions.GetSessionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sessionIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSessionResponse` | `getSessionResponseSchema` | `src/models/get-session-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### invokeBrowser

- **Signature**: `invokeBrowser(request: Sessions.InvokeBrowserRequest, options?: RequestOptions): ApiPromise<InvokeBrowserResponse, Sessions.InvokeBrowserError>`
- **Wire**: `POST /browsers/{browserIdentifier}/sessions/invoke`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InvokeBrowserResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Sessions.InvokeBrowserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sessions.InvokeBrowserRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `browserIdentifier` | `path` | — | `string` | yes |
| `xAmznBrowserSessionId` | `header` | `x-amzn-browser-session-id` | `string` | yes |
| `body` | `body` | — | `BrowsersSessionsInvokeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BrowsersSessionsInvokeRequest` | `browsersSessionsInvokeRequestSchema` | `src/models/browsers-sessions-invoke-request.ts` |
| `InvokeBrowserResponse` | `invokeBrowserResponseSchema` | `src/models/invoke-browser-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### listBrowserSessions

- **Signature**: `listBrowserSessions(request: Sessions.ListBrowserSessionsRequest, options?: RequestOptions): ApiPromise<ListBrowserSessionsResponse, Sessions.ListBrowserSessionsError>`
- **Wire**: `POST /browsers/{browserIdentifier}/sessions/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListBrowserSessionsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Sessions.ListBrowserSessionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sessions.ListBrowserSessionsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `browserIdentifier` | `path` | `string` | yes |
| `body` | `body` | `BrowsersSessionsListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BrowsersSessionsListRequest` | `browsersSessionsListRequestSchema` | `src/models/browsers-sessions-list-request.ts` |
| `ListBrowserSessionsResponse` | `listBrowserSessionsResponseSchema` | `src/models/list-browser-sessions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### listCodeInterpreterSessions

- **Signature**: `listCodeInterpreterSessions(request: Sessions.ListCodeInterpreterSessionsRequest, options?: RequestOptions): ApiPromise<ListCodeInterpreterSessionsResponse, Sessions.ListCodeInterpreterSessionsError>`
- **Wire**: `POST /code-interpreters/{codeInterpreterIdentifier}/sessions/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCodeInterpreterSessionsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Sessions.ListCodeInterpreterSessionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sessions.ListCodeInterpreterSessionsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `codeInterpreterIdentifier` | `path` | `string` | yes |
| `body` | `body` | `CodeInterpretersSessionsListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CodeInterpretersSessionsListRequest` | `codeInterpretersSessionsListRequestSchema` | `src/models/code-interpreters-sessions-list-request.ts` |
| `ListCodeInterpreterSessionsResponse` | `listCodeInterpreterSessionsResponseSchema` | `src/models/list-code-interpreter-sessions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### listEvents

- **Signature**: `listEvents(request: Sessions.ListEventsRequest, options?: RequestOptions): ApiPromise<ListEventsOutput, Sessions.ListEventsError>`
- **Wire**: `POST /memories/{memoryId}/actor/{actorId}/sessions/{sessionId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListEventsOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Sessions.ListEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"invalidInputException"` [400] `InvalidInputException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceException"` [500] `ServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttledException"` [429] `ThrottledException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sessions.ListEventsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `memoryId` | `path` | `string` | yes |
| `sessionId` | `path` | `string` | yes |
| `actorId` | `path` | `string` | yes |
| `body` | `body` | `MemoriesActorSessionsSessionIdRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MemoriesActorSessionsSessionIdRequest` | `memoriesActorSessionsSessionIdRequestSchema` | `src/models/memories-actor-sessions-session-id-request.ts` |
| `ListEventsOutput` | `listEventsOutputSchema` | `src/models/list-events-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InvalidInputException` | `invalidInputExceptionSchema` | `src/models/invalid-input-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottledException` | `throttledExceptionSchema` | `src/models/throttled-exception.ts` |

### listSessions

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listSessions(request?: Sessions.ListSessionsRequest, options?: RequestOptions): ApiPromise<ListSessionsResponse, Sessions.ListSessionsError>`
- **Wire**: `POST /sessions/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListSessionsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Sessions.ListSessionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sessions.ListSessionsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSessionsResponse` | `listSessionsResponseSchema` | `src/models/list-sessions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listSessionsAmazonBedrockSessionsApi

- **Signature**: `listSessionsAmazonBedrockSessionsApi(request: Sessions.ListSessionsAmazonBedrockSessionsApiRequest, options?: RequestOptions): ApiPromise<ListSessionsOutput, Sessions.ListSessionsAmazonBedrockSessionsApiError>`
- **Wire**: `POST /memories/{memoryId}/actor/{actorId}/sessions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListSessionsOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Sessions.ListSessionsAmazonBedrockSessionsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"invalidInputException"` [400] `InvalidInputException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceException"` [500] `ServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttledException"` [429] `ThrottledException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sessions.ListSessionsAmazonBedrockSessionsApiRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `memoryId` | `path` | `string` | yes |
| `actorId` | `path` | `string` | yes |
| `body` | `body` | `MemoriesActorSessionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MemoriesActorSessionsRequest` | `memoriesActorSessionsRequestSchema` | `src/models/memories-actor-sessions-request.ts` |
| `ListSessionsOutput` | `listSessionsOutputSchema` | `src/models/list-sessions-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InvalidInputException` | `invalidInputExceptionSchema` | `src/models/invalid-input-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottledException` | `throttledExceptionSchema` | `src/models/throttled-exception.ts` |

### startBrowserSession

- **Signature**: `startBrowserSession(request: Sessions.StartBrowserSessionRequest, options?: RequestOptions): ApiPromise<StartBrowserSessionResponse, Sessions.StartBrowserSessionError>`
- **Wire**: `PUT /browsers/{browserIdentifier}/sessions/start`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartBrowserSessionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Sessions.StartBrowserSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sessions.StartBrowserSessionRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `browserIdentifier` | `path` | — | `string` | yes |
| `xAmznTraceId` | `header` | `X-Amzn-Trace-Id` | `string` | no |
| `traceparent` | `header` | — | `string` | no |
| `body` | `body` | — | `BrowsersSessionsStartRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BrowsersSessionsStartRequest` | `browsersSessionsStartRequestSchema` | `src/models/browsers-sessions-start-request.ts` |
| `StartBrowserSessionResponse` | `startBrowserSessionResponseSchema` | `src/models/start-browser-session-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### startCodeInterpreterSession

- **Signature**: `startCodeInterpreterSession(request: Sessions.StartCodeInterpreterSessionRequest, options?: RequestOptions): ApiPromise<StartCodeInterpreterSessionResponse, Sessions.StartCodeInterpreterSessionError>`
- **Wire**: `PUT /code-interpreters/{codeInterpreterIdentifier}/sessions/start`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartCodeInterpreterSessionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Sessions.StartCodeInterpreterSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sessions.StartCodeInterpreterSessionRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `codeInterpreterIdentifier` | `path` | — | `string` | yes |
| `xAmznTraceId` | `header` | `X-Amzn-Trace-Id` | `string` | no |
| `traceparent` | `header` | — | `string` | no |
| `body` | `body` | — | `CodeInterpretersSessionsStartRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CodeInterpretersSessionsStartRequest` | `codeInterpretersSessionsStartRequestSchema` | `src/models/code-interpreters-sessions-start-request.ts` |
| `StartCodeInterpreterSessionResponse` | `startCodeInterpreterSessionResponseSchema` | `src/models/start-code-interpreter-session-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### stopBrowserSession

- **Signature**: `stopBrowserSession(request: Sessions.StopBrowserSessionRequest, options?: RequestOptions): ApiPromise<StopBrowserSessionResponse, Sessions.StopBrowserSessionError>`
- **Wire**: `PUT /browsers/{browserIdentifier}/sessions/stop`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopBrowserSessionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Sessions.StopBrowserSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sessions.StopBrowserSessionRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `browserIdentifier` | `path` | — | `string` | yes |
| `sessionId` | `query` | — | `string` | yes |
| `xAmznTraceId` | `header` | `X-Amzn-Trace-Id` | `string` | no |
| `traceparent` | `header` | — | `string` | no |
| `body` | `body` | — | `BrowsersSessionsStopRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BrowsersSessionsStopRequest` | `browsersSessionsStopRequestSchema` | `src/models/browsers-sessions-stop-request.ts` |
| `StopBrowserSessionResponse` | `stopBrowserSessionResponseSchema` | `src/models/stop-browser-session-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### stopCodeInterpreterSession

- **Signature**: `stopCodeInterpreterSession(request: Sessions.StopCodeInterpreterSessionRequest, options?: RequestOptions): ApiPromise<StopCodeInterpreterSessionResponse, Sessions.StopCodeInterpreterSessionError>`
- **Wire**: `PUT /code-interpreters/{codeInterpreterIdentifier}/sessions/stop`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopCodeInterpreterSessionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Sessions.StopCodeInterpreterSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sessions.StopCodeInterpreterSessionRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `codeInterpreterIdentifier` | `path` | — | `string` | yes |
| `sessionId` | `query` | — | `string` | yes |
| `xAmznTraceId` | `header` | `X-Amzn-Trace-Id` | `string` | no |
| `traceparent` | `header` | — | `string` | no |
| `body` | `body` | — | `CodeInterpretersSessionsStopRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CodeInterpretersSessionsStopRequest` | `codeInterpretersSessionsStopRequestSchema` | `src/models/code-interpreters-sessions-stop-request.ts` |
| `StopCodeInterpreterSessionResponse` | `stopCodeInterpreterSessionResponseSchema` | `src/models/stop-code-interpreter-session-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### updateBrowserStream

- **Signature**: `updateBrowserStream(request: Sessions.UpdateBrowserStreamRequest, options?: RequestOptions): ApiPromise<UpdateBrowserStreamResponse, Sessions.UpdateBrowserStreamError>`
- **Wire**: `PUT /browsers/{browserIdentifier}/sessions/streams/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateBrowserStreamResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Sessions.UpdateBrowserStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sessions.UpdateBrowserStreamRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `browserIdentifier` | `path` | `string` | yes |
| `sessionId` | `query` | `string` | yes |
| `body` | `body` | `BrowsersSessionsStreamsUpdateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BrowsersSessionsStreamsUpdateRequest` | `browsersSessionsStreamsUpdateRequestSchema` | `src/models/browsers-sessions-streams-update-request.ts` |
| `UpdateBrowserStreamResponse` | `updateBrowserStreamResponseSchema` | `src/models/update-browser-stream-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### updateSession

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateSession(request: Sessions.UpdateSessionRequest, options?: RequestOptions): ApiPromise<UpdateSessionResponse, Sessions.UpdateSessionError>`
- **Wire**: `PUT /sessions/{sessionIdentifier}/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateSessionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Sessions.UpdateSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sessions.UpdateSessionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sessionIdentifier` | `path` | `string` | yes |
| `body` | `body` | `SessionsRequestUpdateSession` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SessionsRequestUpdateSession` | `sessionsRequestUpdateSessionSchema` | `src/models/sessions-request-update-session.ts` |
| `UpdateSessionResponse` | `updateSessionResponseSchema` | `src/models/update-session-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

