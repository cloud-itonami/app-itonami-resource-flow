<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-resource-flow — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-resource-flow-v1`
- **Display Name**: Resource Flow Supply Chain Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `resourceFlowSupplyChainToRepositoryAnchor` -> `gov.RepositoryAnchor`, `resourceFlowSupplyChainToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ResourceFlowNode` (PK: `entityId`) — A node in the supply-chain resource flow graph representing a material, facility, or processing stage.
- `SupplyChainEdge` (PK: `entityId`) — A directed edge connecting two ResourceFlowNodes, representing material or information flow between stages.
- `AnomalyEvent` (PK: `entityId`) — A detected anomaly in the resource flow graph requiring investigation and resolution.
- `JournalEntry` (PK: `entityId`) — An immutable append-only journal record capturing state transitions and audit events in the resource flow system.
- `KotobaRegistryEntry` (PK: `entityId`) — A schema registration record in the Kotoba type system, binding S-form specifications to ontology object types.
- `GraphSnapshot` (PK: `entityId`) — An immutable point-in-time capture of the entire resource flow graph for provenance and replay.
