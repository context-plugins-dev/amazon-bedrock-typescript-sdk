import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AbTests } from "./resources/ab-tests.js";
import { Actiongroups } from "./resources/actiongroups.js";
import { AdvancedPromptOptimizationJobs } from "./resources/advanced-prompt-optimization-jobs.js";
import { Agentaliases } from "./resources/agentaliases.js";
import { Agentcollaborators } from "./resources/agentcollaborators.js";
import { Agents } from "./resources/agents.js";
import { Agentversions } from "./resources/agentversions.js";
import { Aliases } from "./resources/aliases.js";
import { AsyncInvoke } from "./resources/async-invoke.js";
import { AutomatedReasoningPolicies } from "./resources/automated-reasoning-policies.js";
import { Blueprints } from "./resources/blueprints.js";
import { BrowserProfiles } from "./resources/browser-profiles.js";
import { Browsers } from "./resources/browsers.js";
import { BuildWorkflows } from "./resources/build-workflows.js";
import { CapacityProviders } from "./resources/capacity-providers.js";
import { CodeInterpreters } from "./resources/code-interpreters.js";
import { ConfigurationBundles } from "./resources/configuration-bundles.js";
import { Connectors } from "./resources/connectors.js";
import { Converse } from "./resources/converse.js";
import { CustomModels } from "./resources/custom-models.js";
import { DataAutomationLibraries } from "./resources/data-automation-libraries.js";
import { DataAutomationProjects } from "./resources/data-automation-projects.js";
import { DataSources } from "./resources/data-sources.js";
import { Datasets } from "./resources/datasets.js";
import { Documents } from "./resources/documents.js";
import { Endpoints } from "./resources/endpoints.js";
import { Enforcedguardrailsconfiguration } from "./resources/enforcedguardrailsconfiguration.js";
import { EvaluationJobs } from "./resources/evaluation-jobs.js";
import { Evaluations } from "./resources/evaluations.js";
import { Evaluators } from "./resources/evaluators.js";
import { Events } from "./resources/events.js";
import { Examples } from "./resources/examples.js";
import { Executions } from "./resources/executions.js";
import { Flows } from "./resources/flows.js";
import { FoundationModels } from "./resources/foundation-models.js";
import { Gateways } from "./resources/gateways.js";
import { Guardrails } from "./resources/guardrails.js";
import { Harnesses } from "./resources/harnesses.js";
import { Identities } from "./resources/identities.js";
import { ImportedModels } from "./resources/imported-models.js";
import { InferenceProfiles } from "./resources/inference-profiles.js";
import { Inference } from "./resources/inference.js";
import { Ingestionjobs } from "./resources/ingestionjobs.js";
import { Invocations } from "./resources/invocations.js";
import { Invocationsteps } from "./resources/invocationsteps.js";
import { KnowledgeBases } from "./resources/knowledge-bases.js";
import { LibraryIngestionJobs } from "./resources/library-ingestion-jobs.js";
import { Logging } from "./resources/logging.js";
import { MarketplaceModel } from "./resources/marketplace-model.js";
import { Memories } from "./resources/memories.js";
import { Memoryrecords } from "./resources/memoryrecords.js";
import { ModelCopyJobs } from "./resources/model-copy-jobs.js";
import { ModelCustomization } from "./resources/model-customization.js";
import { ModelImportJobs } from "./resources/model-import-jobs.js";
import { OnlineEvaluationConfigs } from "./resources/online-evaluation-configs.js";
import { Operations } from "./resources/operations.js";
import { Payments } from "./resources/payments.js";
import { Policies } from "./resources/policies.js";
import { PolicyEngines } from "./resources/policy-engines.js";
import { PolicyGenerations } from "./resources/policy-generations.js";
import { PromptRouters } from "./resources/prompt-routers.js";
import { Prompts } from "./resources/prompts.js";
import { ProvisionedModelThroughput } from "./resources/provisioned-model-throughput.js";
import { ProvisionedThroughput } from "./resources/provisioned-throughput.js";
import { RateLimits } from "./resources/rate-limits.js";
import { Recommendations } from "./resources/recommendations.js";
import { Records } from "./resources/records.js";
import { Registries } from "./resources/registries.js";
import { ResourcePolicy } from "./resources/resource-policy.js";
import { Retrievalinstructions } from "./resources/retrievalinstructions.js";
import { Rules } from "./resources/rules.js";
import { RuntimeEndpoints } from "./resources/runtime-endpoints.js";
import { Runtimes } from "./resources/runtimes.js";
import { Sessions } from "./resources/sessions.js";
import { Stop } from "./resources/stop.js";
import { Targets } from "./resources/targets.js";
import { TestCases } from "./resources/test-cases.js";
import { Versions } from "./resources/versions.js";
import { Vpcconfigurations } from "./resources/vpcconfigurations.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon Bedrock. 5 operation(s).
 */
export class AmazonBedrockClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #abTests?: AbTests;
  #actiongroups?: Actiongroups;
  #advancedPromptOptimizationJobs?: AdvancedPromptOptimizationJobs;
  #agentaliases?: Agentaliases;
  #agentcollaborators?: Agentcollaborators;
  #agents?: Agents;
  #agentversions?: Agentversions;
  #aliases?: Aliases;
  #asyncInvoke?: AsyncInvoke;
  #automatedReasoningPolicies?: AutomatedReasoningPolicies;
  #blueprints?: Blueprints;
  #browserProfiles?: BrowserProfiles;
  #browsers?: Browsers;
  #buildWorkflows?: BuildWorkflows;
  #capacityProviders?: CapacityProviders;
  #codeInterpreters?: CodeInterpreters;
  #configurationBundles?: ConfigurationBundles;
  #connectors?: Connectors;
  #converse?: Converse;
  #customModels?: CustomModels;
  #dataAutomationLibraries?: DataAutomationLibraries;
  #dataAutomationProjects?: DataAutomationProjects;
  #dataSources?: DataSources;
  #datasets?: Datasets;
  #documents?: Documents;
  #endpoints?: Endpoints;
  #enforcedguardrailsconfiguration?: Enforcedguardrailsconfiguration;
  #evaluationJobs?: EvaluationJobs;
  #evaluations?: Evaluations;
  #evaluators?: Evaluators;
  #events?: Events;
  #examples?: Examples;
  #executions?: Executions;
  #flows?: Flows;
  #foundationModels?: FoundationModels;
  #gateways?: Gateways;
  #guardrails?: Guardrails;
  #harnesses?: Harnesses;
  #identities?: Identities;
  #importedModels?: ImportedModels;
  #inference?: Inference;
  #inferenceProfiles?: InferenceProfiles;
  #ingestionjobs?: Ingestionjobs;
  #invocations?: Invocations;
  #invocationsteps?: Invocationsteps;
  #knowledgeBases?: KnowledgeBases;
  #libraryIngestionJobs?: LibraryIngestionJobs;
  #logging?: Logging;
  #marketplaceModel?: MarketplaceModel;
  #memories?: Memories;
  #memoryrecords?: Memoryrecords;
  #modelCopyJobs?: ModelCopyJobs;
  #modelCustomization?: ModelCustomization;
  #modelImportJobs?: ModelImportJobs;
  #onlineEvaluationConfigs?: OnlineEvaluationConfigs;
  #operations?: Operations;
  #payments?: Payments;
  #policies?: Policies;
  #policyEngines?: PolicyEngines;
  #policyGenerations?: PolicyGenerations;
  #promptRouters?: PromptRouters;
  #prompts?: Prompts;
  #provisionedModelThroughput?: ProvisionedModelThroughput;
  #provisionedThroughput?: ProvisionedThroughput;
  #rateLimits?: RateLimits;
  #recommendations?: Recommendations;
  #records?: Records;
  #registries?: Registries;
  #resourcePolicy?: ResourcePolicy;
  #retrievalinstructions?: Retrievalinstructions;
  #rules?: Rules;
  #runtimeEndpoints?: RuntimeEndpoints;
  #runtimes?: Runtimes;
  #sessions?: Sessions;
  #stop?: Stop;
  #targets?: Targets;
  #testCases?: TestCases;
  #versions?: Versions;
  #vpcconfigurations?: Vpcconfigurations;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_BEDROCK_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonBedrockClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get abTests(): AbTests {
    return (this.#abTests ??= new AbTests(this.#rawClient, this.#servers, this.#auth));
  }

  get actiongroups(): Actiongroups {
    return (this.#actiongroups ??= new Actiongroups(this.#rawClient, this.#servers, this.#auth));
  }

  get advancedPromptOptimizationJobs(): AdvancedPromptOptimizationJobs {
    return (this.#advancedPromptOptimizationJobs ??= new AdvancedPromptOptimizationJobs(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get agentaliases(): Agentaliases {
    return (this.#agentaliases ??= new Agentaliases(this.#rawClient, this.#servers, this.#auth));
  }

  get agentcollaborators(): Agentcollaborators {
    return (this.#agentcollaborators ??= new Agentcollaborators(this.#rawClient, this.#servers, this.#auth));
  }

  get agents(): Agents {
    return (this.#agents ??= new Agents(this.#rawClient, this.#servers, this.#auth));
  }

  get agentversions(): Agentversions {
    return (this.#agentversions ??= new Agentversions(this.#rawClient, this.#servers, this.#auth));
  }

  get aliases(): Aliases {
    return (this.#aliases ??= new Aliases(this.#rawClient, this.#servers, this.#auth));
  }

  get asyncInvoke(): AsyncInvoke {
    return (this.#asyncInvoke ??= new AsyncInvoke(this.#rawClient, this.#servers, this.#auth));
  }

  get automatedReasoningPolicies(): AutomatedReasoningPolicies {
    return (this.#automatedReasoningPolicies ??= new AutomatedReasoningPolicies(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get blueprints(): Blueprints {
    return (this.#blueprints ??= new Blueprints(this.#rawClient, this.#servers, this.#auth));
  }

  get browserProfiles(): BrowserProfiles {
    return (this.#browserProfiles ??= new BrowserProfiles(this.#rawClient, this.#servers, this.#auth));
  }

  get browsers(): Browsers {
    return (this.#browsers ??= new Browsers(this.#rawClient, this.#servers, this.#auth));
  }

  get buildWorkflows(): BuildWorkflows {
    return (this.#buildWorkflows ??= new BuildWorkflows(this.#rawClient, this.#servers, this.#auth));
  }

  get capacityProviders(): CapacityProviders {
    return (this.#capacityProviders ??= new CapacityProviders(this.#rawClient, this.#servers, this.#auth));
  }

  get codeInterpreters(): CodeInterpreters {
    return (this.#codeInterpreters ??= new CodeInterpreters(this.#rawClient, this.#servers, this.#auth));
  }

  get configurationBundles(): ConfigurationBundles {
    return (this.#configurationBundles ??= new ConfigurationBundles(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get connectors(): Connectors {
    return (this.#connectors ??= new Connectors(this.#rawClient, this.#servers, this.#auth));
  }

  get converse(): Converse {
    return (this.#converse ??= new Converse(this.#rawClient, this.#servers, this.#auth));
  }

  get customModels(): CustomModels {
    return (this.#customModels ??= new CustomModels(this.#rawClient, this.#servers, this.#auth));
  }

  get dataAutomationLibraries(): DataAutomationLibraries {
    return (this.#dataAutomationLibraries ??= new DataAutomationLibraries(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get dataAutomationProjects(): DataAutomationProjects {
    return (this.#dataAutomationProjects ??= new DataAutomationProjects(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get dataSources(): DataSources {
    return (this.#dataSources ??= new DataSources(this.#rawClient, this.#servers, this.#auth));
  }

  get datasets(): Datasets {
    return (this.#datasets ??= new Datasets(this.#rawClient, this.#servers, this.#auth));
  }

  get documents(): Documents {
    return (this.#documents ??= new Documents(this.#rawClient, this.#servers, this.#auth));
  }

  get endpoints(): Endpoints {
    return (this.#endpoints ??= new Endpoints(this.#rawClient, this.#servers, this.#auth));
  }

  get enforcedguardrailsconfiguration(): Enforcedguardrailsconfiguration {
    return (this.#enforcedguardrailsconfiguration ??= new Enforcedguardrailsconfiguration(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get evaluationJobs(): EvaluationJobs {
    return (this.#evaluationJobs ??= new EvaluationJobs(this.#rawClient, this.#servers, this.#auth));
  }

  get evaluations(): Evaluations {
    return (this.#evaluations ??= new Evaluations(this.#rawClient, this.#servers, this.#auth));
  }

  get evaluators(): Evaluators {
    return (this.#evaluators ??= new Evaluators(this.#rawClient, this.#servers, this.#auth));
  }

  get events(): Events {
    return (this.#events ??= new Events(this.#rawClient, this.#servers, this.#auth));
  }

  get examples(): Examples {
    return (this.#examples ??= new Examples(this.#rawClient, this.#servers, this.#auth));
  }

  get executions(): Executions {
    return (this.#executions ??= new Executions(this.#rawClient, this.#servers, this.#auth));
  }

  get flows(): Flows {
    return (this.#flows ??= new Flows(this.#rawClient, this.#servers, this.#auth));
  }

  get foundationModels(): FoundationModels {
    return (this.#foundationModels ??= new FoundationModels(this.#rawClient, this.#servers, this.#auth));
  }

  get gateways(): Gateways {
    return (this.#gateways ??= new Gateways(this.#rawClient, this.#servers, this.#auth));
  }

  get guardrails(): Guardrails {
    return (this.#guardrails ??= new Guardrails(this.#rawClient, this.#servers, this.#auth));
  }

  get harnesses(): Harnesses {
    return (this.#harnesses ??= new Harnesses(this.#rawClient, this.#servers, this.#auth));
  }

  get identities(): Identities {
    return (this.#identities ??= new Identities(this.#rawClient, this.#servers, this.#auth));
  }

  get importedModels(): ImportedModels {
    return (this.#importedModels ??= new ImportedModels(this.#rawClient, this.#servers, this.#auth));
  }

  get inference(): Inference {
    return (this.#inference ??= new Inference(this.#rawClient, this.#servers, this.#auth));
  }

  get inferenceProfiles(): InferenceProfiles {
    return (this.#inferenceProfiles ??= new InferenceProfiles(this.#rawClient, this.#servers, this.#auth));
  }

  get ingestionjobs(): Ingestionjobs {
    return (this.#ingestionjobs ??= new Ingestionjobs(this.#rawClient, this.#servers, this.#auth));
  }

  get invocations(): Invocations {
    return (this.#invocations ??= new Invocations(this.#rawClient, this.#servers, this.#auth));
  }

  get invocationsteps(): Invocationsteps {
    return (this.#invocationsteps ??= new Invocationsteps(this.#rawClient, this.#servers, this.#auth));
  }

  get knowledgeBases(): KnowledgeBases {
    return (this.#knowledgeBases ??= new KnowledgeBases(this.#rawClient, this.#servers, this.#auth));
  }

  get libraryIngestionJobs(): LibraryIngestionJobs {
    return (this.#libraryIngestionJobs ??= new LibraryIngestionJobs(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get logging(): Logging {
    return (this.#logging ??= new Logging(this.#rawClient, this.#servers, this.#auth));
  }

  get marketplaceModel(): MarketplaceModel {
    return (this.#marketplaceModel ??= new MarketplaceModel(this.#rawClient, this.#servers, this.#auth));
  }

  get memories(): Memories {
    return (this.#memories ??= new Memories(this.#rawClient, this.#servers, this.#auth));
  }

  get memoryrecords(): Memoryrecords {
    return (this.#memoryrecords ??= new Memoryrecords(this.#rawClient, this.#servers, this.#auth));
  }

  get modelCopyJobs(): ModelCopyJobs {
    return (this.#modelCopyJobs ??= new ModelCopyJobs(this.#rawClient, this.#servers, this.#auth));
  }

  get modelCustomization(): ModelCustomization {
    return (this.#modelCustomization ??= new ModelCustomization(this.#rawClient, this.#servers, this.#auth));
  }

  get modelImportJobs(): ModelImportJobs {
    return (this.#modelImportJobs ??= new ModelImportJobs(this.#rawClient, this.#servers, this.#auth));
  }

  get onlineEvaluationConfigs(): OnlineEvaluationConfigs {
    return (this.#onlineEvaluationConfigs ??= new OnlineEvaluationConfigs(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get payments(): Payments {
    return (this.#payments ??= new Payments(this.#rawClient, this.#servers, this.#auth));
  }

  get policies(): Policies {
    return (this.#policies ??= new Policies(this.#rawClient, this.#servers, this.#auth));
  }

  get policyEngines(): PolicyEngines {
    return (this.#policyEngines ??= new PolicyEngines(this.#rawClient, this.#servers, this.#auth));
  }

  get policyGenerations(): PolicyGenerations {
    return (this.#policyGenerations ??= new PolicyGenerations(this.#rawClient, this.#servers, this.#auth));
  }

  get promptRouters(): PromptRouters {
    return (this.#promptRouters ??= new PromptRouters(this.#rawClient, this.#servers, this.#auth));
  }

  get prompts(): Prompts {
    return (this.#prompts ??= new Prompts(this.#rawClient, this.#servers, this.#auth));
  }

  get provisionedModelThroughput(): ProvisionedModelThroughput {
    return (this.#provisionedModelThroughput ??= new ProvisionedModelThroughput(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get provisionedThroughput(): ProvisionedThroughput {
    return (this.#provisionedThroughput ??= new ProvisionedThroughput(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get rateLimits(): RateLimits {
    return (this.#rateLimits ??= new RateLimits(this.#rawClient, this.#servers, this.#auth));
  }

  get recommendations(): Recommendations {
    return (this.#recommendations ??= new Recommendations(this.#rawClient, this.#servers, this.#auth));
  }

  get records(): Records {
    return (this.#records ??= new Records(this.#rawClient, this.#servers, this.#auth));
  }

  get registries(): Registries {
    return (this.#registries ??= new Registries(this.#rawClient, this.#servers, this.#auth));
  }

  get resourcePolicy(): ResourcePolicy {
    return (this.#resourcePolicy ??= new ResourcePolicy(this.#rawClient, this.#servers, this.#auth));
  }

  get retrievalinstructions(): Retrievalinstructions {
    return (this.#retrievalinstructions ??= new Retrievalinstructions(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get rules(): Rules {
    return (this.#rules ??= new Rules(this.#rawClient, this.#servers, this.#auth));
  }

  get runtimeEndpoints(): RuntimeEndpoints {
    return (this.#runtimeEndpoints ??= new RuntimeEndpoints(this.#rawClient, this.#servers, this.#auth));
  }

  get runtimes(): Runtimes {
    return (this.#runtimes ??= new Runtimes(this.#rawClient, this.#servers, this.#auth));
  }

  get sessions(): Sessions {
    return (this.#sessions ??= new Sessions(this.#rawClient, this.#servers, this.#auth));
  }

  get stop(): Stop {
    return (this.#stop ??= new Stop(this.#rawClient, this.#servers, this.#auth));
  }

  get targets(): Targets {
    return (this.#targets ??= new Targets(this.#rawClient, this.#servers, this.#auth));
  }

  get testCases(): TestCases {
    return (this.#testCases ??= new TestCases(this.#rawClient, this.#servers, this.#auth));
  }

  get versions(): Versions {
    return (this.#versions ??= new Versions(this.#rawClient, this.#servers, this.#auth));
  }

  get vpcconfigurations(): Vpcconfigurations {
    return (this.#vpcconfigurations ??= new Vpcconfigurations(this.#rawClient, this.#servers, this.#auth));
  }
}
