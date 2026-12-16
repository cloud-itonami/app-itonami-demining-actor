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

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "Identity manifest for the demining actor, binding DID composition to operational scope and jurisdictional authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorDid: str(),
    manifestVersion: str(),
    operationalScope: str(),
    registeredAt: ts(),
    manifestActive: bool(),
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

export const objCellPlan = defineObject({
  apiName: "CellPlan",
  displayName: "Cell Plan",
  pluralDisplayName: "Cell Plans",
  description: "A planning artifact describing the sweep sequence, clearance strategy, and effect descriptions for a mine action cell.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellId: str(),
    plannedAreaHectares: dbl(),
    sweepSequence: str(),
    planStatus: str(),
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

export const objHazardousAreaRecord = defineObject({
  apiName: "HazardousAreaRecord",
  displayName: "Hazardous Area Record",
  pluralDisplayName: "Hazardous Area Records",
  description: "A record documenting a hazardous area identified during mine action operations, including contamination type and clearance status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    areaCode: str(),
    contaminationType: str(),
    estimatedMines: int(),
    clearedAt: ts(),
    isCleared: bool(),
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

export const objGateAttestation = defineObject({
  apiName: "GateAttestation",
  displayName: "Gate Attestation",
  pluralDisplayName: "Gate Attestations",
  description: "An attestation record verifying that a gate condition has been satisfied before a cell plan may proceed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateId: str(),
    attestedByDid: str(),
    attestationDigest: str(),
    attestedAt: ts(),
    gateSatisfied: bool(),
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

export const objJurisdictionInstrument = defineObject({
  apiName: "JurisdictionInstrument",
  displayName: "Jurisdiction Instrument",
  pluralDisplayName: "Jurisdiction Instruments",
  description: "A legal instrument governing mine action operations within a specific jurisdiction, including ratification status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    instrumentCode: str(),
    jurisdictionName: str(),
    ratifiedAt: ts(),
    isRatified: bool(),
    effectiveFrom: ts(),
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

export const objDidComposition = defineObject({
  apiName: "DidComposition",
  displayName: "DID Composition",
  pluralDisplayName: "DID Compositions",
  description: "A decentralized identifier composition record containing verification methods and service endpoints for the actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didValue: str(),
    verificationMethodCount: int(),
    serviceEndpointCount: int(),
    composedAt: ts(),
    compositionValid: bool(),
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

export const linkActorManifestHasCellPlan = defineLink({
  apiName: "actorManifestHasCellPlan",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "cellPlans",
      displayName: "cellPlans",
      pluralDisplayName: "cellPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellPlan,
    metadata: {
      apiName: "actorManifest",
      displayName: "actorManifest",
      pluralDisplayName: "actorManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellPlanRequiresGateAttestation = defineLink({
  apiName: "cellPlanRequiresGateAttestation",
  one: {
    object: objCellPlan,
    metadata: {
      apiName: "requiredAttestations",
      displayName: "requiredAttestations",
      pluralDisplayName: "requiredAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGateAttestation,
    metadata: {
      apiName: "cellPlan",
      displayName: "cellPlan",
      pluralDisplayName: "cellPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellPlanIdentifiesHazardousArea = defineLink({
  apiName: "cellPlanIdentifiesHazardousArea",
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

export const linkJurisdictionInstrumentGovernsActorManifest = defineLink({
  apiName: "jurisdictionInstrumentGovernsActorManifest",
  one: {
    object: objJurisdictionInstrument,
    metadata: {
      apiName: "governedActorManifests",
      displayName: "governedActorManifests",
      pluralDisplayName: "governedActorManifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifest,
    metadata: {
      apiName: "jurisdictionInstrument",
      displayName: "jurisdictionInstrument",
      pluralDisplayName: "jurisdictionInstrument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorManifestComposesDid = defineLink({
  apiName: "actorManifestComposesDid",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "deminingActorHmaToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "deminingActorHmaGovernedRecords",
      displayName: "deminingActorHmaGovernedRecords",
      pluralDisplayName: "deminingActorHmaGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifest,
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
  apiName: "deminingActorHmaToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "deminingActorHmaDomainItems",
      displayName: "deminingActorHmaDomainItems",
      pluralDisplayName: "deminingActorHmaDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifest,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterActorIdentity = defineCreateObjectAction({
  objectType: objActorManifest,
  apiName: "register-actor-identity",
  displayName: "Register Actor Identity",
  description: "Registers a new demining actor identity by creating an ActorManifest linked to a DID composition and jurisdiction instrument.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorDid: reqStr(),
    manifestVersion: reqStr(),
    operationalScope: reqStr(),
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
  description: "Evaluates gate attestations and jurisdiction instruments to produce a cell plan with blocked or ready status and effect descriptions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellId: reqStr(),
    plannedAreaHectares: reqDbl(),
    sweepSequence: reqStr(),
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
  description: "Creates or updates a hazardous area record with contamination classification and estimated mine count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    areaCode: reqStr(),
    contaminationType: reqStr(),
    estimatedMines: reqInt(),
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
  description: "Verifies gate attestation digests and satisfaction status to determine whether a cell plan may proceed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateId: reqStr(),
    attestedByDid: reqStr(),
    attestationDigest: reqStr(),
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
  description: "Marks a jurisdiction instrument as ratified, enabling actor manifests to be governed under its authority.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    instrumentCode: reqStr(),
    jurisdictionName: reqStr(),
    ratifiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
