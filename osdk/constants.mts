export const REPO_FULL_NAME = "cloud-itonami/app-itonami-resource-flow" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-resource-flow-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.resourceflowsupplychain" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiResourceFlow" as const;
export const ONTOLOGY_DISPLAY_NAME = "Resource Flow Supply Chain Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for rare-earth supply-chain resource flow tracking, anomaly detection, and Kotoba schema registry management across the cloud-itonami platform." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "resourceFlowSupplyChainToRepositoryAnchor",
    "fromObject": "ResourceFlowNode",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "resourceFlowSupplyChainToCanonicalParent",
    "fromObject": "ResourceFlowNode",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 7 as const;
export const SDK_PACKAGE_NAME = "@itonami/resource-flow-supply-chain-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ResourceFlowNode": "entityId",
  "SupplyChainEdge": "entityId",
  "AnomalyEvent": "entityId",
  "JournalEntry": "entityId",
  "KotobaRegistryEntry": "entityId",
  "GraphSnapshot": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "append-journal-entry": {
    "objectType": "JournalEntry",
    "primaryKey": "entityId"
  },
  "flag-anomaly": {
    "objectType": "AnomalyEvent",
    "primaryKey": "entityId"
  },
  "resolve-anomaly": {
    "objectType": "AnomalyEvent",
    "primaryKey": "entityId"
  },
  "update-node-status": {
    "objectType": "ResourceFlowNode",
    "primaryKey": "entityId"
  },
  "register-kotoba-schema": {
    "objectType": "KotobaRegistryEntry",
    "primaryKey": "entityId"
  },
  "capture-graph-snapshot": {
    "objectType": "GraphSnapshot",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
