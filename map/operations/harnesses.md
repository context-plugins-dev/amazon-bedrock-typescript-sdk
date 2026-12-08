<!-- Generated file — do not edit; regenerated with the SDK. -->

# Harnesses — operations

Accessor: `client.harnesses` · Source: `src/resources/harnesses.ts` · 6 operations · Request and error types: namespace `Harnesses`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createHarness

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createHarness(request?: Harnesses.CreateHarnessRequest, options?: RequestOptions): ApiPromise<CreateHarnessResponse, Harnesses.CreateHarnessError>`
- **Wire**: `POST /harnesses`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateHarnessResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Harnesses.CreateHarnessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Harnesses.CreateHarnessRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `HarnessesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `HarnessesRequest` | `harnessesRequestSchema` | `src/models/harnesses-request.ts` |
| `CreateHarnessResponse` | `createHarnessResponseSchema` | `src/models/create-harness-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deleteHarness

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteHarness(request: Harnesses.DeleteHarnessRequest, options?: RequestOptions): ApiPromise<DeleteHarnessResponse, Harnesses.DeleteHarnessError>`
- **Wire**: `DELETE /harnesses/{harnessId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteHarnessResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Harnesses.DeleteHarnessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Harnesses.DeleteHarnessRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `harnessId` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |
| `deleteManagedMemory` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteHarnessResponse` | `deleteHarnessResponseSchema` | `src/models/delete-harness-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### getHarness

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getHarness(request: Harnesses.GetHarnessRequest, options?: RequestOptions): ApiPromise<GetHarnessResponse, Harnesses.GetHarnessError>`
- **Wire**: `GET /harnesses/{harnessId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetHarnessResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Harnesses.GetHarnessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Harnesses.GetHarnessRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `harnessId` | `path` | `string` | yes |
| `harnessVersion` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetHarnessResponse` | `getHarnessResponseSchema` | `src/models/get-harness-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### invokeHarness

- **Signature**: `invokeHarness(request: Harnesses.InvokeHarnessRequest, options?: RequestOptions): ApiPromise<InvokeHarnessResponse, Harnesses.InvokeHarnessError>`
- **Wire**: `POST /harnesses/invoke`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InvokeHarnessResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Harnesses.InvokeHarnessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"runtimeClientError"` [424] `RuntimeClientError` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Harnesses.InvokeHarnessRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `harnessArn` | `query` | — | `string` | yes |
| `qualifier` | `query` | — | `string` | no |
| `xAmznBedrockAgentCoreRuntimeSessionId` | `header` | `X-Amzn-Bedrock-AgentCore-Runtime-Session-Id` | `string` | yes |
| `xAmznBedrockAgentCoreRuntimeUserId` | `header` | `X-Amzn-Bedrock-AgentCore-Runtime-User-Id` | `string` | no |
| `traceparent` | `header` | — | `string` | no |
| `tracestate` | `header` | — | `string` | no |
| `xAmznTraceId` | `header` | `X-Amzn-Trace-Id` | `string` | no |
| `baggage` | `header` | — | `string` | no |
| `body` | `body` | — | `HarnessesInvokeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `HarnessesInvokeRequest` | `harnessesInvokeRequestSchema` | `src/models/harnesses-invoke-request.ts` |
| `InvokeHarnessResponse` | `invokeHarnessResponseSchema` | `src/models/invoke-harness-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `RuntimeClientError` | `runtimeClientErrorSchema` | `src/models/runtime-client-error.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### listHarnesses

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listHarnesses(request?: Harnesses.ListHarnessesRequest, options?: RequestOptions): ApiPromise<ListHarnessesResponse, Harnesses.ListHarnessesError>`
- **Wire**: `GET /harnesses`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListHarnessesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Harnesses.ListHarnessesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Harnesses.ListHarnessesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListHarnessesResponse` | `listHarnessesResponseSchema` | `src/models/list-harnesses-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### updateHarness

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateHarness(request: Harnesses.UpdateHarnessRequest, options?: RequestOptions): ApiPromise<UpdateHarnessResponse, Harnesses.UpdateHarnessError>`
- **Wire**: `PATCH /harnesses/{harnessId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateHarnessResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Harnesses.UpdateHarnessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Harnesses.UpdateHarnessRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `harnessId` | `path` | `string` | yes |
| `body` | `body` | `HarnessesRequestUpdateHarness` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `HarnessesRequestUpdateHarness` | `harnessesRequestUpdateHarnessSchema` | `src/models/harnesses-request-update-harness.ts` |
| `UpdateHarnessResponse` | `updateHarnessResponseSchema` | `src/models/update-harness-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

