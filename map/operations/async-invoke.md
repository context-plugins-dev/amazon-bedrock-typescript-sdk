<!-- Generated file — do not edit; regenerated with the SDK. -->

# AsyncInvoke — operations

Accessor: `client.asyncInvoke` · Source: `src/resources/async-invoke.ts` · 3 operations · Request and error types: namespace `AsyncInvoke`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getAsyncInvoke

- **Server**: `defaultAmazonBedrockAsyncInvokeApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAsyncInvoke(request: AsyncInvoke.GetAsyncInvokeRequest, options?: RequestOptions): ApiPromise<GetAsyncInvokeResponse, AsyncInvoke.GetAsyncInvokeError>`
- **Wire**: `GET /async-invoke/{invocationArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAsyncInvokeResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `AsyncInvoke.GetAsyncInvokeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AsyncInvoke.GetAsyncInvokeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `invocationArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAsyncInvokeResponse` | `getAsyncInvokeResponseSchema` | `src/models/get-async-invoke-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAsyncInvokes

- **Server**: `defaultAmazonBedrockAsyncInvokeApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAsyncInvokes(request?: AsyncInvoke.ListAsyncInvokesRequest, options?: RequestOptions): ApiPromise<ListAsyncInvokesResponse, AsyncInvoke.ListAsyncInvokesError>`
- **Wire**: `GET /async-invoke`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAsyncInvokesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `AsyncInvoke.ListAsyncInvokesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AsyncInvoke.ListAsyncInvokesRequest` (7):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `submitTimeAfter` | `query` | `Date` (date-time) | no |
| `submitTimeBefore` | `query` | `Date` (date-time) | no |
| `statusEquals` | `query` | `StatusEquals` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `sortBy` | `query` | `SortByAmazonBedrockAsyncInvokeApi` | no |
| `sortOrder` | `query` | `SortOrder` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusEquals` | `statusEqualsSchema` | `src/models/status-equals.ts` |
| `SortByAmazonBedrockAsyncInvokeApi` | `sortByAmazonBedrockAsyncInvokeApiSchema` | `src/models/sort-by-amazon-bedrock-async-invoke-api.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `ListAsyncInvokesResponse` | `listAsyncInvokesResponseSchema` | `src/models/list-async-invokes-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startAsyncInvoke

- **Server**: `defaultAmazonBedrockAsyncInvokeApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startAsyncInvoke(request?: AsyncInvoke.StartAsyncInvokeRequest, options?: RequestOptions): ApiPromise<StartAsyncInvokeResponse, AsyncInvoke.StartAsyncInvokeError>`
- **Wire**: `POST /async-invoke`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartAsyncInvokeResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `AsyncInvoke.StartAsyncInvokeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AsyncInvoke.StartAsyncInvokeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AsyncInvokeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AsyncInvokeRequest` | `asyncInvokeRequestSchema` | `src/models/async-invoke-request.ts` |
| `StartAsyncInvokeResponse` | `startAsyncInvokeResponseSchema` | `src/models/start-async-invoke-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

