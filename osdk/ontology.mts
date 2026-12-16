import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objResourceFlowNode = defineObject({
  apiName: "ResourceFlowNode",
  displayName: "Resource Flow Node",
  pluralDisplayName: "Resource Flow Nodes",
  description: "A node in the supply-chain resource flow graph representing a material, facility, or processing stage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    nodeType: str(),
    capacityTons: dbl(),
    currentLoadTons: dbl(),
    status: str(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyChainEdge = defineObject({
  apiName: "SupplyChainEdge",
  displayName: "Supply Chain Edge",
  pluralDisplayName: "Supply Chain Edges",
  description: "A directed edge connecting two ResourceFlowNodes, representing material or information flow between stages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceNodeId: str(),
    targetNodeId: str(),
    flowRateTonsPerDay: dbl(),
    materialType: str(),
    riskScore: dbl(),
    lastFlowUpdate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnomalyEvent = defineObject({
  apiName: "AnomalyEvent",
  displayName: "Anomaly Event",
  pluralDisplayName: "Anomaly Events",
  description: "A detected anomaly in the resource flow graph requiring investigation and resolution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    detectedAt: ts(),
    severity: str(),
    affectedNodeId: str(),
    anomalyType: str(),
    isResolved: bool(),
    resolvedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJournalEntry = defineObject({
  apiName: "JournalEntry",
  displayName: "Journal Entry",
  pluralDisplayName: "Journal Entrys",
  description: "An immutable append-only journal record capturing state transitions and audit events in the resource flow system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    appendedAt: ts(),
    entryType: str(),
    payloadDigest: str(),
    relatedEntityId: str(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaRegistryEntry = defineObject({
  apiName: "KotobaRegistryEntry",
  displayName: "Kotoba Registry Entry",
  pluralDisplayName: "Kotoba Registry Entrys",
  description: "A schema registration record in the Kotoba type system, binding S-form specifications to ontology object types.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    schemaName: str(),
    schemaVersion: str(),
    registeredAt: ts(),
    targetObjectApiName: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGraphSnapshot = defineObject({
  apiName: "GraphSnapshot",
  displayName: "Graph Snapshot",
  pluralDisplayName: "Graph Snapshots",
  description: "An immutable point-in-time capture of the entire resource flow graph for provenance and replay.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    capturedAt: ts(),
    nodeCount: int(),
    edgeCount: int(),
    snapshotDigest: str(),
    isPublished: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkNodeHasEdge = defineLink({
  apiName: "nodeHasEdge",
  one: {
    object: objResourceFlowNode,
    metadata: {
      apiName: "outgoingEdges",
      displayName: "outgoingEdges",
      pluralDisplayName: "outgoingEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyChainEdge,
    metadata: {
      apiName: "sourceNode",
      displayName: "sourceNode",
      pluralDisplayName: "sourceNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEdgeTargetsNode = defineLink({
  apiName: "edgeTargetsNode",
  one: {
    object: objSupplyChainEdge,
    metadata: {
      apiName: "targetNode",
      displayName: "targetNode",
      pluralDisplayName: "targetNode",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceFlowNode,
    metadata: {
      apiName: "incomingEdges",
      displayName: "incomingEdges",
      pluralDisplayName: "incomingEdges",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNodeHasAnomaly = defineLink({
  apiName: "nodeHasAnomaly",
  one: {
    object: objResourceFlowNode,
    metadata: {
      apiName: "anomalyEvents",
      displayName: "anomalyEvents",
      pluralDisplayName: "anomalyEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnomalyEvent,
    metadata: {
      apiName: "affectedNode",
      displayName: "affectedNode",
      pluralDisplayName: "affectedNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJournalEntryReferencesEntity = defineLink({
  apiName: "journalEntryReferencesEntity",
  one: {
    object: objJournalEntry,
    metadata: {
      apiName: "referencedNode",
      displayName: "referencedNode",
      pluralDisplayName: "referencedNode",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceFlowNode,
    metadata: {
      apiName: "journalEntries",
      displayName: "journalEntries",
      pluralDisplayName: "journalEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSnapshotContainsNode = defineLink({
  apiName: "snapshotContainsNode",
  one: {
    object: objGraphSnapshot,
    metadata: {
      apiName: "includedNodes",
      displayName: "includedNodes",
      pluralDisplayName: "includedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceFlowNode,
    metadata: {
      apiName: "containingSnapshot",
      displayName: "containingSnapshot",
      pluralDisplayName: "containingSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "resourceFlowSupplyChainToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "resourceFlowSupplyChainGovernedRecords",
      displayName: "resourceFlowSupplyChainGovernedRecords",
      pluralDisplayName: "resourceFlowSupplyChainGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceFlowNode,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "resourceFlowSupplyChainToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "resourceFlowSupplyChainDomainItems",
      displayName: "resourceFlowSupplyChainDomainItems",
      pluralDisplayName: "resourceFlowSupplyChainDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceFlowNode,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionAppendJournalEntry = defineCreateObjectAction({
  objectType: objJournalEntry,
  apiName: "append-journal-entry",
  displayName: "Append Journal Entry",
  description: "Appends a new immutable entry to the resource flow journal, recording a state transition or audit event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    appendedAt: reqTs(),
    entryType: reqStr(),
    payloadDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagAnomaly = defineCreateObjectAction({
  objectType: objAnomalyEvent,
  apiName: "flag-anomaly",
  displayName: "Flag Anomaly",
  description: "Creates a new anomaly event record when a deviation is detected in the resource flow graph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    detectedAt: reqTs(),
    severity: reqStr(),
    affectedNodeId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveAnomaly = defineCreateObjectAction({
  objectType: objAnomalyEvent,
  apiName: "resolve-anomaly",
  displayName: "Resolve Anomaly",
  description: "Marks an existing anomaly event as resolved and records resolution notes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    detectedAt: reqTs(),
    severity: reqStr(),
    affectedNodeId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateNodeStatus = defineCreateObjectAction({
  objectType: objResourceFlowNode,
  apiName: "update-node-status",
  displayName: "Update Node Status",
  description: "Updates the operational status of a resource flow node (active, degraded, offline, decommissioned).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeName: reqStr(),
    nodeType: reqStr(),
    capacityTons: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterKotobaSchema = defineCreateObjectAction({
  objectType: objKotobaRegistryEntry,
  apiName: "register-kotoba-schema",
  displayName: "Register Kotoba Schema",
  description: "Registers a Kotoba S-form schema specification and binds it to an ontology object type.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    schemaName: reqStr(),
    schemaVersion: reqStr(),
    registeredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureGraphSnapshot = defineCreateObjectAction({
  objectType: objGraphSnapshot,
  apiName: "capture-graph-snapshot",
  displayName: "Capture Graph Snapshot",
  description: "Captures an immutable point-in-time snapshot of the entire resource flow graph for provenance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    capturedAt: reqTs(),
    nodeCount: reqInt(),
    edgeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
