export const REPO_FULL_NAME = "cloud-itonami/app-itonami-resource-flow" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-resource-flow-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.resourceflow" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiResourceFlow" as const;
export const ONTOLOGY_DISPLAY_NAME = "Resource Flow Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking rare-earth and industrial resource supply-chain flows, anomalies, and journal events across the Itonami platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/resource-flow-osdk/1" as const;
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
  "GraphSnapshot": "entityId",
  "KotobaRegistryEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "flag-anomaly": {
    "objectType": "AnomalyEvent",
    "primaryKey": "entityId"
  },
  "resolve-anomaly": {
    "objectType": "AnomalyEvent",
    "primaryKey": "entityId"
  },
  "append-journal-entry": {
    "objectType": "JournalEntry",
    "primaryKey": "entityId"
  },
  "capture-graph-snapshot": {
    "objectType": "GraphSnapshot",
    "primaryKey": "entityId"
  },
  "register-kotoba-schema": {
    "objectType": "KotobaRegistryEntry",
    "primaryKey": "entityId"
  },
  "update-node-status": {
    "objectType": "ResourceFlowNode",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
