<!-- Generated file — do not edit; regenerated with the SDK. -->

# Rules — operations

Accessor: `client.rules` · Source: `src/resources/rules.ts` · 5 operations · Request and error types: namespace `Rules`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createGatewayRule

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createGatewayRule(request: Rules.CreateGatewayRuleRequest, options?: RequestOptions): ApiPromise<CreateGatewayRuleResponse, Rules.CreateGatewayRuleError>`
- **Wire**: `POST /gateways/{gatewayIdentifier}/rules`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateGatewayRuleResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Rules.CreateGatewayRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.CreateGatewayRuleRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `gatewayIdentifier` | `path` | `string` | yes |
| `body` | `body` | `GatewaysRulesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GatewaysRulesRequest` | `gatewaysRulesRequestSchema` | `src/models/gateways-rules-request.ts` |
| `CreateGatewayRuleResponse` | `createGatewayRuleResponseSchema` | `src/models/create-gateway-rule-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deleteGatewayRule

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteGatewayRule(request: Rules.DeleteGatewayRuleRequest, options?: RequestOptions): ApiPromise<DeleteGatewayRuleResponse, Rules.DeleteGatewayRuleError>`
- **Wire**: `DELETE /gateways/{gatewayIdentifier}/rules/{ruleId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteGatewayRuleResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Rules.DeleteGatewayRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.DeleteGatewayRuleRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `gatewayIdentifier` | `path` | `string` | yes |
| `ruleId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteGatewayRuleResponse` | `deleteGatewayRuleResponseSchema` | `src/models/delete-gateway-rule-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### getGatewayRule

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getGatewayRule(request: Rules.GetGatewayRuleRequest, options?: RequestOptions): ApiPromise<GetGatewayRuleResponse, Rules.GetGatewayRuleError>`
- **Wire**: `GET /gateways/{gatewayIdentifier}/rules/{ruleId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetGatewayRuleResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Rules.GetGatewayRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.GetGatewayRuleRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `gatewayIdentifier` | `path` | `string` | yes |
| `ruleId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetGatewayRuleResponse` | `getGatewayRuleResponseSchema` | `src/models/get-gateway-rule-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listGatewayRules

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listGatewayRules(request: Rules.ListGatewayRulesRequest, options?: RequestOptions): ApiPromise<ListGatewayRulesResponse, Rules.ListGatewayRulesError>`
- **Wire**: `GET /gateways/{gatewayIdentifier}/rules`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListGatewayRulesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Rules.ListGatewayRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.ListGatewayRulesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `gatewayIdentifier` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListGatewayRulesResponse` | `listGatewayRulesResponseSchema` | `src/models/list-gateway-rules-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### updateGatewayRule

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateGatewayRule(request: Rules.UpdateGatewayRuleRequest, options?: RequestOptions): ApiPromise<UpdateGatewayRuleResponse, Rules.UpdateGatewayRuleError>`
- **Wire**: `PATCH /gateways/{gatewayIdentifier}/rules/{ruleId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateGatewayRuleResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Rules.UpdateGatewayRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.UpdateGatewayRuleRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `gatewayIdentifier` | `path` | `string` | yes |
| `ruleId` | `path` | `string` | yes |
| `body` | `body` | `GatewaysRulesRequestUpdateGatewayRule` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GatewaysRulesRequestUpdateGatewayRule` | `gatewaysRulesRequestUpdateGatewayRuleSchema` | `src/models/gateways-rules-request-update-gateway-rule.ts` |
| `UpdateGatewayRuleResponse` | `updateGatewayRuleResponseSchema` | `src/models/update-gateway-rule-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

