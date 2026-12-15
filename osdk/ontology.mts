import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-resource-flow under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objResourceFlowNode = defineObject({
  apiName: "ResourceFlowNode",
  displayName: "Resource Flow Node",
  pluralDisplayName: "Resource Flow Nodes",
  description: "A node in the resource supply-chain graph representing a material, facility, or processing stage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    materialCategory: str(),
    capacityTonsPerYear: dbl(),
    operationalStatus: str(),
    lastAuditTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyChainEdge = defineObject({
  apiName: "SupplyChainEdge",
  displayName: "Supply Chain Edge",
  pluralDisplayName: "Supply Chain Edges",
  description: "A directed edge connecting two resource flow nodes, representing material transfer or dependency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceNodeId: str(),
    targetNodeId: str(),
    transferVolumeTons: dbl(),
    flowVelocity: dbl(),
    isBottleneck: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnomalyEvent = defineObject({
  apiName: "AnomalyEvent",
  displayName: "Anomaly Event",
  pluralDisplayName: "Anomaly Events",
  description: "A detected deviation from expected resource flow patterns, requiring investigation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    severityLevel: str(),
    detectedAt: ts(),
    affectedNodeId: str(),
    deviationPercent: dbl(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJournalEntry = defineObject({
  apiName: "JournalEntry",
  displayName: "Journal Entry",
  pluralDisplayName: "Journal Entrys",
  description: "An immutable append-only record in the resource flow journal, capturing state transitions and audit trails.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryTimestamp: ts(),
    eventType: str(),
    payloadHash: str(),
    provenanceUri: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGraphSnapshot = defineObject({
  apiName: "GraphSnapshot",
  displayName: "Graph Snapshot",
  pluralDisplayName: "Graph Snapshots",
  description: "A point-in-time capture of the entire resource flow graph for analysis and replay.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotTimestamp: ts(),
    nodeCount: int(),
    edgeCount: int(),
    graphFormat: str(),
    storageUri: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaRegistryEntry = defineObject({
  apiName: "KotobaRegistryEntry",
  displayName: "Kotoba Registry Entry",
  pluralDisplayName: "Kotoba Registry Entrys",
  description: "A registration record in the Kotoba S-form type registry, mapping ontology types to runtime schemas.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    schemaName: str(),
    versionTag: str(),
    isPublished: bool(),
    registeredAt: ts(),
    validationScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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

export const linkJournalRecordsNode = defineLink({
  apiName: "journalRecordsNode",
  one: {
    object: objJournalEntry,
    metadata: {
      apiName: "journalEntries",
      displayName: "journalEntries",
      pluralDisplayName: "journalEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceFlowNode,
    metadata: {
      apiName: "recordedNode",
      displayName: "recordedNode",
      pluralDisplayName: "recordedNode",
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
      apiName: "snapshotNodes",
      displayName: "snapshotNodes",
      pluralDisplayName: "snapshotNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceFlowNode,
    metadata: {
      apiName: "capturedBySnapshot",
      displayName: "capturedBySnapshot",
      pluralDisplayName: "capturedBySnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionFlagAnomaly = defineCreateObjectAction({
  objectType: objAnomalyEvent,
  apiName: "flag-anomaly",
  displayName: "Flag Anomaly",
  description: "Create a new anomaly event record when a flow deviation is detected by the monitoring system.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    severityLevel: reqStr(),
    detectedAt: reqTs(),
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
  description: "Mark an existing anomaly event as resolved after investigation and remediation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    severityLevel: reqStr(),
    detectedAt: reqTs(),
    affectedNodeId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendJournalEntry = defineCreateObjectAction({
  objectType: objJournalEntry,
  apiName: "append-journal-entry",
  displayName: "Append Journal Entry",
  description: "Append a new immutable entry to the resource flow journal with provenance tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryTimestamp: reqTs(),
    eventType: reqStr(),
    payloadHash: reqStr(),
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
  description: "Create a point-in-time snapshot of the current resource flow graph state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotTimestamp: reqTs(),
    nodeCount: reqInt(),
    edgeCount: reqInt(),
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
  description: "Register or update a Kotoba S-form schema definition in the type registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    schemaName: reqStr(),
    versionTag: reqStr(),
    isPublished: reqBool(),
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
  description: "Change the operational status of a resource flow node and trigger a journal entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeName: reqStr(),
    materialCategory: reqStr(),
    capacityTonsPerYear: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
