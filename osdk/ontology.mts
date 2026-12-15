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
  description: "Common governed interface for cloud-itonami/app-itonami-demining-actor under ADR-2608130100 and ADR-0093.",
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

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "The JSON-LD manifest describing the demining actor identity, capabilities, and governance constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestUri: str(),
    actorLabel: str(),
    manifestVersion: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDidComposition = defineObject({
  apiName: "DidComposition",
  displayName: "DID Composition",
  pluralDisplayName: "DID Compositions",
  description: "A Decentralized Identifier composition record stored in .well-known/did.json, establishing the actor's cryptographic identity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didValue: str(),
    verificationMethodCount: int(),
    serviceEndpointCount: int(),
    compositionTimestamp: ts(),
    isRevoked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGateAttestation = defineObject({
  apiName: "GateAttestation",
  displayName: "Gate Attestation",
  pluralDisplayName: "Gate Attestations",
  description: "An attestation record that gates whether the actor may proceed with a cell-plan; represents a verified condition or credential.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationType: str(),
    issuerDid: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    isSatisfied: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCellPlan = defineObject({
  apiName: "CellPlan",
  displayName: "Cell Plan",
  pluralDisplayName: "Cell Plans",
  description: "The pure planning output from murakumo.cljc cell-plan; a :blocked or :ready value containing :mst/put-record effect descriptions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planStatus: str(),
    effectDescriptionCount: int(),
    plannedAt: ts(),
    isExecutable: bool(),
    hazardousAreaCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHazardousAreaRecord = defineObject({
  apiName: "HazardousAreaRecord",
  displayName: "Hazardous Area Record",
  pluralDisplayName: "Hazardous Area Records",
  description: "A record describing a hazardous area identified during humanitarian mine action planning.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    areaCode: str(),
    latitude: dbl(),
    longitude: dbl(),
    riskLevel: int(),
    surveyedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionInstrument = defineObject({
  apiName: "JurisdictionInstrument",
  displayName: "Jurisdiction Instrument",
  pluralDisplayName: "Jurisdiction Instruments",
  description: "A legal instrument or treaty reference governing mine action in a specific jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    instrumentName: str(),
    jurisdictionCode: str(),
    ratifiedAt: ts(),
    isInForce: bool(),
    crosswalkRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorManifestHasDidComposition = defineLink({
  apiName: "actorManifestHasDidComposition",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "didCompositions",
      displayName: "didCompositions",
      pluralDisplayName: "didCompositions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDidComposition,
    metadata: {
      apiName: "actorManifest",
      displayName: "actorManifest",
      pluralDisplayName: "actorManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGateAttestationGatesCellPlan = defineLink({
  apiName: "gateAttestationGatesCellPlan",
  one: {
    object: objGateAttestation,
    metadata: {
      apiName: "gatedCellPlans",
      displayName: "gatedCellPlans",
      pluralDisplayName: "gatedCellPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellPlan,
    metadata: {
      apiName: "gateAttestations",
      displayName: "gateAttestations",
      pluralDisplayName: "gateAttestations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellPlanProducesHazardousAreaRecord = defineLink({
  apiName: "cellPlanProducesHazardousAreaRecord",
  one: {
    object: objCellPlan,
    metadata: {
      apiName: "hazardousAreaRecords",
      displayName: "hazardousAreaRecords",
      pluralDisplayName: "hazardousAreaRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHazardousAreaRecord,
    metadata: {
      apiName: "cellPlan",
      displayName: "cellPlan",
      pluralDisplayName: "cellPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHazardousAreaRecordGovernedByInstrument = defineLink({
  apiName: "hazardousAreaRecordGovernedByInstrument",
  one: {
    object: objHazardousAreaRecord,
    metadata: {
      apiName: "governingInstruments",
      displayName: "governingInstruments",
      pluralDisplayName: "governingInstruments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionInstrument,
    metadata: {
      apiName: "hazardousAreaRecords",
      displayName: "hazardousAreaRecords",
      pluralDisplayName: "hazardousAreaRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDidCompositionVerifiesGateAttestation = defineLink({
  apiName: "didCompositionVerifiesGateAttestation",
  one: {
    object: objDidComposition,
    metadata: {
      apiName: "verifications",
      displayName: "verifications",
      pluralDisplayName: "verifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGateAttestation,
    metadata: {
      apiName: "didComposition",
      displayName: "didComposition",
      pluralDisplayName: "didComposition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterActorIdentity = defineCreateObjectAction({
  objectType: objActorManifest,
  apiName: "register-actor-identity",
  displayName: "Register Actor Identity",
  description: "Registers a new actor manifest with its DID composition, establishing the actor's cryptographic identity for the demining-actor boundary.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestUri: reqStr(),
    actorLabel: reqStr(),
    manifestVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateGateAttestations = defineCreateObjectAction({
  objectType: objGateAttestation,
  apiName: "evaluate-gate-attestations",
  displayName: "Evaluate Gate Attestations",
  description: "Evaluates whether a set of gate attestations are satisfied, determining whether a cell-plan can proceed to :ready status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationType: reqStr(),
    issuerDid: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeCellPlan = defineCreateObjectAction({
  objectType: objCellPlan,
  apiName: "compute-cell-plan",
  displayName: "Compute Cell Plan",
  description: "Invokes the pure murakumo.cljc planning boundary to produce a :blocked or :ready cell-plan with :mst/put-record effect descriptions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planStatus: reqStr(),
    effectDescriptionCount: reqInt(),
    plannedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyHazardousArea = defineCreateObjectAction({
  objectType: objHazardousAreaRecord,
  apiName: "classify-hazardous-area",
  displayName: "Classify Hazardous Area",
  description: "Creates or updates a hazardous area record with risk level classification and geospatial coordinates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    areaCode: reqStr(),
    latitude: reqDbl(),
    longitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRatifyJurisdictionInstrument = defineCreateObjectAction({
  objectType: objJurisdictionInstrument,
  apiName: "ratify-jurisdiction-instrument",
  displayName: "Ratify Jurisdiction Instrument",
  description: "Records a new jurisdiction instrument or updates its in-force status for a given jurisdiction.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    instrumentName: reqStr(),
    jurisdictionCode: reqStr(),
    ratifiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
