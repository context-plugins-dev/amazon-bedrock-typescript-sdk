<!-- Generated file — do not edit; regenerated with the SDK. -->

# Vpcconfigurations — operations

Accessor: `client.vpcconfigurations` · Source: `src/resources/vpcconfigurations.ts` · 4 operations · Request and error types: namespace `Vpcconfigurations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createVpcConfiguration

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createVpcConfiguration(request: Vpcconfigurations.CreateVpcConfigurationRequest, options?: RequestOptions): ApiPromise<CreateVpcConfigurationResponse, Vpcconfigurations.CreateVpcConfigurationError>`
- **Wire**: `POST /knowledgebases/{knowledgeBaseId}/vpcconfigurations/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateVpcConfigurationResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Vpcconfigurations.CreateVpcConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Vpcconfigurations.CreateVpcConfigurationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `knowledgeBaseId` | `path` | `string` | yes |
| `body` | `body` | `KnowledgebasesVpcconfigurationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `KnowledgebasesVpcconfigurationsRequest` | `knowledgebasesVpcconfigurationsRequestSchema` | `src/models/knowledgebases-vpcconfigurations-request.ts` |
| `CreateVpcConfigurationResponse` | `createVpcConfigurationResponseSchema` | `src/models/create-vpc-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### deleteVpcConfiguration

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteVpcConfiguration(request: Vpcconfigurations.DeleteVpcConfigurationRequest, options?: RequestOptions): ApiPromise<DeleteVpcConfigurationResponse, Vpcconfigurations.DeleteVpcConfigurationError>`
- **Wire**: `DELETE /knowledgebases/{knowledgeBaseId}/vpcconfigurations/{vpcConfigurationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteVpcConfigurationResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Vpcconfigurations.DeleteVpcConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Vpcconfigurations.DeleteVpcConfigurationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `knowledgeBaseId` | `path` | `string` | yes |
| `vpcConfigurationId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteVpcConfigurationResponse` | `deleteVpcConfigurationResponseSchema` | `src/models/delete-vpc-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### getVpcConfiguration

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getVpcConfiguration(request: Vpcconfigurations.GetVpcConfigurationRequest, options?: RequestOptions): ApiPromise<GetVpcConfigurationResponse, Vpcconfigurations.GetVpcConfigurationError>`
- **Wire**: `GET /knowledgebases/{knowledgeBaseId}/vpcconfigurations/{vpcConfigurationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetVpcConfigurationResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Vpcconfigurations.GetVpcConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Vpcconfigurations.GetVpcConfigurationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `knowledgeBaseId` | `path` | `string` | yes |
| `vpcConfigurationId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetVpcConfigurationResponse` | `getVpcConfigurationResponseSchema` | `src/models/get-vpc-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### listVpcConfigurations

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listVpcConfigurations(request: Vpcconfigurations.ListVpcConfigurationsRequest, options?: RequestOptions): ApiPromise<ListVpcConfigurationsResponse, Vpcconfigurations.ListVpcConfigurationsError>`
- **Wire**: `GET /knowledgebases/{knowledgeBaseId}/vpcconfigurations/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListVpcConfigurationsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Vpcconfigurations.ListVpcConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Vpcconfigurations.ListVpcConfigurationsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `knowledgeBaseId` | `path` | `string` | yes |
| `status` | `query` | `StatusListVpcConfigurations` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListVpcConfigurations` | `statusListVpcConfigurationsSchema` | `src/models/status-list-vpc-configurations.ts` |
| `ListVpcConfigurationsResponse` | `listVpcConfigurationsResponseSchema` | `src/models/list-vpc-configurations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

