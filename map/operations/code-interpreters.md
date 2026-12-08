<!-- Generated file — do not edit; regenerated with the SDK. -->

# CodeInterpreters — operations

Accessor: `client.codeInterpreters` · Source: `src/resources/code-interpreters.ts` · 4 operations · Request and error types: namespace `CodeInterpreters`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCodeInterpreter

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createCodeInterpreter(request?: CodeInterpreters.CreateCodeInterpreterRequest, options?: RequestOptions): ApiPromise<CreateCodeInterpreterResponse, CodeInterpreters.CreateCodeInterpreterError>`
- **Wire**: `PUT /code-interpreters`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCodeInterpreterResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `CodeInterpreters.CreateCodeInterpreterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CodeInterpreters.CreateCodeInterpreterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CodeInterpretersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CodeInterpretersRequest` | `codeInterpretersRequestSchema` | `src/models/code-interpreters-request.ts` |
| `CreateCodeInterpreterResponse` | `createCodeInterpreterResponseSchema` | `src/models/create-code-interpreter-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deleteCodeInterpreter

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteCodeInterpreter(request: CodeInterpreters.DeleteCodeInterpreterRequest, options?: RequestOptions): ApiPromise<DeleteCodeInterpreterResponse, CodeInterpreters.DeleteCodeInterpreterError>`
- **Wire**: `DELETE /code-interpreters/{codeInterpreterId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteCodeInterpreterResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `CodeInterpreters.DeleteCodeInterpreterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CodeInterpreters.DeleteCodeInterpreterRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `codeInterpreterId` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteCodeInterpreterResponse` | `deleteCodeInterpreterResponseSchema` | `src/models/delete-code-interpreter-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### getCodeInterpreter

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCodeInterpreter(request: CodeInterpreters.GetCodeInterpreterRequest, options?: RequestOptions): ApiPromise<GetCodeInterpreterResponse, CodeInterpreters.GetCodeInterpreterError>`
- **Wire**: `GET /code-interpreters/{codeInterpreterId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCodeInterpreterResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `CodeInterpreters.GetCodeInterpreterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CodeInterpreters.GetCodeInterpreterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `codeInterpreterId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCodeInterpreterResponse` | `getCodeInterpreterResponseSchema` | `src/models/get-code-interpreter-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listCodeInterpreters

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listCodeInterpreters(request?: CodeInterpreters.ListCodeInterpretersRequest, options?: RequestOptions): ApiPromise<ListCodeInterpretersResponse, CodeInterpreters.ListCodeInterpretersError>`
- **Wire**: `POST /code-interpreters`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCodeInterpretersResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `CodeInterpreters.ListCodeInterpretersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CodeInterpreters.ListCodeInterpretersRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `type` | `query` | `TypeListBrowsers` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TypeListBrowsers` | `typeListBrowsersSchema` | `src/models/type-list-browsers.ts` |
| `ListCodeInterpretersResponse` | `listCodeInterpretersResponseSchema` | `src/models/list-code-interpreters-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

