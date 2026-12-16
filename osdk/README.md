<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-demining-actor — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-demining-actor-v1`
- **Display Name**: Humanitarian Mine Action Actor Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `deminingActorHmaToRepositoryAnchor` -> `gov.RepositoryAnchor`, `deminingActorHmaToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ActorManifest` (PK: `entityId`) — Identity manifest for the demining actor, binding DID composition to operational scope and jurisdictional authority.
- `CellPlan` (PK: `entityId`) — A planning artifact describing the sweep sequence, clearance strategy, and effect descriptions for a mine action cell.
- `HazardousAreaRecord` (PK: `entityId`) — A record documenting a hazardous area identified during mine action operations, including contamination type and clearance status.
- `GateAttestation` (PK: `entityId`) — An attestation record verifying that a gate condition has been satisfied before a cell plan may proceed.
- `JurisdictionInstrument` (PK: `entityId`) — A legal instrument governing mine action operations within a specific jurisdiction, including ratification status.
- `DidComposition` (PK: `entityId`) — A decentralized identifier composition record containing verification methods and service endpoints for the actor.
