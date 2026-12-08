<!-- Generated file — do not edit; regenerated with the SDK. -->

# Aliases — operations

Accessor: `client.aliases` · Source: `src/resources/aliases.ts` · 6 operations · Request and error types: namespace `Aliases`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createFlowAlias

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createFlowAlias(request: Aliases.CreateFlowAliasRequest, options?: RequestOptions): ApiPromise<CreateFlowAliasResponse, Aliases.CreateFlowAliasError>`
- **Wire**: `POST /flows/{flowIdentifier}/aliases`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateFlowAliasResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Aliases.CreateFlowAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Aliases.CreateFlowAliasRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `flowIdentifier` | `path` | `string` | yes |
| `body` | `body` | `FlowsAliasesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FlowsAliasesRequest` | `flowsAliasesRequestSchema` | `src/models/flows-aliases-request.ts` |
| `CreateFlowAliasResponse` | `createFlowAliasResponseSchema` | `src/models/create-flow-alias-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### deleteFlowAlias

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteFlowAlias(request: Aliases.DeleteFlowAliasRequest, options?: RequestOptions): ApiPromise<DeleteFlowAliasResponse, Aliases.DeleteFlowAliasError>`
- **Wire**: `DELETE /flows/{flowIdentifier}/aliases/{aliasIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteFlowAliasResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Aliases.DeleteFlowAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Aliases.DeleteFlowAliasRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `flowIdentifier` | `path` | `string` | yes |
| `aliasIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteFlowAliasResponse` | `deleteFlowAliasResponseSchema` | `src/models/delete-flow-alias-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### getFlowAlias

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getFlowAlias(request: Aliases.GetFlowAliasRequest, options?: RequestOptions): ApiPromise<GetFlowAliasResponse, Aliases.GetFlowAliasError>`
- **Wire**: `GET /flows/{flowIdentifier}/aliases/{aliasIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetFlowAliasResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Aliases.GetFlowAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Aliases.GetFlowAliasRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `flowIdentifier` | `path` | `string` | yes |
| `aliasIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetFlowAliasResponse` | `getFlowAliasResponseSchema` | `src/models/get-flow-alias-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### invokeFlow

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `invokeFlow(request: Aliases.InvokeFlowRequest, options?: RequestOptions): ApiPromise<InvokeFlowResponse, Aliases.InvokeFlowError>`
- **Wire**: `POST /flows/{flowIdentifier}/aliases/{flowAliasIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InvokeFlowResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Aliases.InvokeFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badGatewayException"` [502] `BadGatewayException` · `"conflictException"` [409] `ConflictException` · `"dependencyFailedException"` [424] `DependencyFailedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [400] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Aliases.InvokeFlowRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `flowIdentifier` | `path` | `string` | yes |
| `flowAliasIdentifier` | `path` | `string` | yes |
| `body` | `body` | `FlowsAliasesRequestInvokeFlow` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FlowsAliasesRequestInvokeFlow` | `flowsAliasesRequestInvokeFlowSchema` | `src/models/flows-aliases-request-invoke-flow.ts` |
| `InvokeFlowResponse` | `invokeFlowResponseSchema` | `src/models/invoke-flow-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DependencyFailedException` | `dependencyFailedExceptionSchema` | `src/models/dependency-failed-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listFlowAliases

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listFlowAliases(request: Aliases.ListFlowAliasesRequest, options?: RequestOptions): ApiPromise<ListFlowAliasesResponse, Aliases.ListFlowAliasesError>`
- **Wire**: `GET /flows/{flowIdentifier}/aliases`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListFlowAliasesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Aliases.ListFlowAliasesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Aliases.ListFlowAliasesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `flowIdentifier` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListFlowAliasesResponse` | `listFlowAliasesResponseSchema` | `src/models/list-flow-aliases-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### updateFlowAlias

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateFlowAlias(request: Aliases.UpdateFlowAliasRequest, options?: RequestOptions): ApiPromise<UpdateFlowAliasResponse, Aliases.UpdateFlowAliasError>`
- **Wire**: `PUT /flows/{flowIdentifier}/aliases/{aliasIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateFlowAliasResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Aliases.UpdateFlowAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Aliases.UpdateFlowAliasRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `flowIdentifier` | `path` | `string` | yes |
| `aliasIdentifier` | `path` | `string` | yes |
| `body` | `body` | `FlowsAliasesRequestUpdateFlowAlias` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FlowsAliasesRequestUpdateFlowAlias` | `flowsAliasesRequestUpdateFlowAliasSchema` | `src/models/flows-aliases-request-update-flow-alias.ts` |
| `UpdateFlowAliasResponse` | `updateFlowAliasResponseSchema` | `src/models/update-flow-alias-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

