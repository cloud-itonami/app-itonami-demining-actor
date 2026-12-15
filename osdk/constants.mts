export const REPO_FULL_NAME = "cloud-itonami/app-itonami-demining-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-demining-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.deminingactorhma" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiDeminingActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Humanitarian Mine Action Actor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the demining-actor repository: actor identity, DID composition, gate attestations, and the pure cell-plan planning boundary for humanitarian mine action records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/demining-actor-hma-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorManifest": "entityId",
  "DidComposition": "entityId",
  "GateAttestation": "entityId",
  "CellPlan": "entityId",
  "HazardousAreaRecord": "entityId",
  "JurisdictionInstrument": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-actor-identity": {
    "objectType": "ActorManifest",
    "primaryKey": "entityId"
  },
  "evaluate-gate-attestations": {
    "objectType": "GateAttestation",
    "primaryKey": "entityId"
  },
  "compute-cell-plan": {
    "objectType": "CellPlan",
    "primaryKey": "entityId"
  },
  "classify-hazardous-area": {
    "objectType": "HazardousAreaRecord",
    "primaryKey": "entityId"
  },
  "ratify-jurisdiction-instrument": {
    "objectType": "JurisdictionInstrument",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
