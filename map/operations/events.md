<!-- Generated file — do not edit; regenerated with the SDK. -->

# Events — operations

Accessor: `client.events` · Source: `src/resources/events.ts` · 4 operations · Request and error types: namespace `Events`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEvent

- **Signature**: `createEvent(request: Events.CreateEventRequest, options?: RequestOptions): ApiPromise<CreateEventOutput, Events.CreateEventError>`
- **Wire**: `POST /memories/{memoryId}/events`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateEventOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Events.CreateEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"invalidInputException"` [400] `InvalidInputException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"retryableConflictException"` [409] `RetryableConflictException` · `"serviceException"` [500] `ServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttledException"` [429] `ThrottledException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Events.CreateEventRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `memoryId` | `path` | `string` | yes |
| `body` | `body` | `MemoriesEventsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MemoriesEventsRequest` | `memoriesEventsRequestSchema` | `src/models/memories-events-request.ts` |
| `CreateEventOutput` | `createEventOutputSchema` | `src/models/create-event-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InvalidInputException` | `invalidInputExceptionSchema` | `src/models/invalid-input-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `RetryableConflictException` | `retryableConflictExceptionSchema` | `src/models/retryable-conflict-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottledException` | `throttledExceptionSchema` | `src/models/throttled-exception.ts` |

### deleteEvent

- **Signature**: `deleteEvent(request: Events.DeleteEventRequest, options?: RequestOptions): ApiPromise<DeleteEventOutput, Events.DeleteEventError>`
- **Wire**: `DELETE /memories/{memoryId}/actor/{actorId}/sessions/{sessionId}/events/{eventId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteEventOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Events.DeleteEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"invalidInputException"` [400] `InvalidInputException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceException"` [500] `ServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttledException"` [429] `ThrottledException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Events.DeleteEventRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `memoryId` | `path` | `string` | yes |
| `sessionId` | `path` | `string` | yes |
| `eventId` | `path` | `string` | yes |
| `actorId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteEventOutput` | `deleteEventOutputSchema` | `src/models/delete-event-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InvalidInputException` | `invalidInputExceptionSchema` | `src/models/invalid-input-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottledException` | `throttledExceptionSchema` | `src/models/throttled-exception.ts` |

### getEvent

- **Signature**: `getEvent(request: Events.GetEventRequest, options?: RequestOptions): ApiPromise<GetEventOutput, Events.GetEventError>`
- **Wire**: `GET /memories/{memoryId}/actor/{actorId}/sessions/{sessionId}/events/{eventId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEventOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Events.GetEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"invalidInputException"` [400] `InvalidInputException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceException"` [500] `ServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttledException"` [429] `ThrottledException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Events.GetEventRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `memoryId` | `path` | `string` | yes |
| `sessionId` | `path` | `string` | yes |
| `actorId` | `path` | `string` | yes |
| `eventId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEventOutput` | `getEventOutputSchema` | `src/models/get-event-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InvalidInputException` | `invalidInputExceptionSchema` | `src/models/invalid-input-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottledException` | `throttledExceptionSchema` | `src/models/throttled-exception.ts` |

### listFlowExecutionEvents

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listFlowExecutionEvents(request: Events.ListFlowExecutionEventsRequest, options?: RequestOptions): ApiPromise<ListFlowExecutionEventsResponse, Events.ListFlowExecutionEventsError>`
- **Wire**: `GET /flows/{flowIdentifier}/aliases/{flowAliasIdentifier}/executions/{executionIdentifier}/events`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListFlowExecutionEventsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Events.ListFlowExecutionEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Events.ListFlowExecutionEventsRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `flowIdentifier` | `path` | `string` | yes |
| `flowAliasIdentifier` | `path` | `string` | yes |
| `executionIdentifier` | `path` | `string` | yes |
| `eventType` | `query` | `EventType` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EventType` | `eventTypeSchema` | `src/models/event-type.ts` |
| `ListFlowExecutionEventsResponse` | `listFlowExecutionEventsResponseSchema` | `src/models/list-flow-execution-events-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

