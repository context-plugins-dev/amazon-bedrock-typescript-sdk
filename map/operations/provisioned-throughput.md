<!-- Generated file — do not edit; regenerated with the SDK. -->

# ProvisionedThroughput — operations

Accessor: `client.provisionedThroughput` · Source: `src/resources/provisioned-throughput.ts` · 2 operations · Request and error types: namespace `ProvisionedThroughput`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createProvisionedModelThroughput2

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createProvisionedModelThroughput2(request?: ProvisionedThroughput.CreateProvisionedModelThroughput2Request, options?: RequestOptions): ApiPromise<CreateProvisionedModelThroughputResponse, ProvisionedThroughput.CreateProvisionedModelThroughput2Error>`
- **Wire**: `POST /provisioned-model-throughput`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateProvisionedModelThroughputResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ProvisionedThroughput.CreateProvisionedModelThroughput2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [400] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisionedThroughput.CreateProvisionedModelThroughput2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ProvisionedModelThroughputRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProvisionedModelThroughputRequest` | `provisionedModelThroughputRequestSchema` | `src/models/provisioned-model-throughput-request.ts` |
| `CreateProvisionedModelThroughputResponse` | `createProvisionedModelThroughputResponseSchema` | `src/models/create-provisioned-model-throughput-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listProvisionedModelThroughputs2

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listProvisionedModelThroughputs2(request?: ProvisionedThroughput.ListProvisionedModelThroughputs2Request, options?: RequestOptions): ApiPromise<ListProvisionedModelThroughputsResponse, ProvisionedThroughput.ListProvisionedModelThroughputs2Error>`
- **Wire**: `GET /provisioned-model-throughputs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListProvisionedModelThroughputsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ProvisionedThroughput.ListProvisionedModelThroughputs2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProvisionedThroughput.ListProvisionedModelThroughputs2Request` (9):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `creationTimeAfter` | `query` | `Date` (date-time) | no |
| `creationTimeBefore` | `query` | `Date` (date-time) | no |
| `statusEquals` | `query` | `StatusEqualsAmazonBedrockProvisionedModelThroughputApi` | no |
| `modelArnEquals` | `query` | `string` | no |
| `nameContains` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `sortBy` | `query` | `SortBy` | no |
| `sortOrder` | `query` | `SortOrder` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusEqualsAmazonBedrockProvisionedModelThroughputApi` | `statusEqualsAmazonBedrockProvisionedModelThroughputApiSchema` | `src/models/status-equals-amazon-bedrock-provisioned-model-throughput-api.ts` |
| `SortBy` | `sortBySchema` | `src/models/sort-by.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `ListProvisionedModelThroughputsResponse` | `listProvisionedModelThroughputsResponseSchema` | `src/models/list-provisioned-model-throughputs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

