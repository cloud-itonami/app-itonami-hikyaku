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

export const objHikyakuJob = defineObject({
  apiName: "HikyakuJob",
  displayName: "Hikyaku Job",
  pluralDisplayName: "Hikyaku Jobs",
  description: "A messenger job representing a single legal procedure execution from stamp purchase through dispatch, governed by the step state machine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobStatus: str(),
    principalDid: str(),
    procedureType: str(),
    completedAt: ts(),
    totalFeeYen: dbl(),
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

export const objShusetsuStep = defineObject({
  apiName: "ShusetsuStep",
  displayName: "Shusetsu Step",
  pluralDisplayName: "Shusetsu Steps",
  description: "A single step in the hikyaku procedure state machine; no step is considered complete without captured evidence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stepIndex: int(),
    stepAction: str(),
    stepStatus: str(),
    evidenceHash: str(),
    startedAt: ts(),
    completedAt: ts(),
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

export const objShusetsuBunsho = defineObject({
  apiName: "ShusetsuBunsho",
  displayName: "Shusetsu Bunsho",
  pluralDisplayName: "Shusetsu Bunshos",
  description: "A legal document (bunsho) that the hikyaku is responsible for handling — purchasing stamps for, sealing, and dispatching, but never drafting, amending, or signing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentType: str(),
    stampRequired: bool(),
    stampAmountYen: dbl(),
    originalSealed: bool(),
    preSealHash: str(),
    postSealHash: str(),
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

export const objShoukyoShoumei = defineObject({
  apiName: "ShoukyoShoumei",
  displayName: "Shoukyo Shoumei",
  pluralDisplayName: "Shoukyo Shoumeis",
  description: "A revenue stamp (shoukyo shoumei) purchased by the hikyaku for affixing to documents; the hikyaku never cancels the stamp itself.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stampSerial: str(),
    stampAmountYen: dbl(),
    purchasedAt: ts(),
    affixedToDocument: bool(),
    cancelledByPrincipal: bool(),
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

export const objHoukaiBukuro = defineObject({
  apiName: "HoukaiBukuro",
  displayName: "Houkai Bukuro",
  pluralDisplayName: "Houkai Bukuros",
  description: "A sealed envelope (houkai buukuro) containing documents prepared for dispatch by the hikyaku.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sealHash: str(),
    sealedAt: ts(),
    dispatchedAt: ts(),
    trackingNumber: str(),
    dispatchMethod: str(),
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

export const objShuuryouin = defineObject({
  apiName: "Shuuryouin",
  displayName: "Shuuryouin",
  pluralDisplayName: "Shuuryouins",
  description: "A completion seal (shuuryouin) applied by the governor to mark a job as fully executed with all evidence preserved.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sealDigest: str(),
    sealedAt: ts(),
    governorId: str(),
    allStepsVerified: bool(),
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

export const linkJobContainsStep = defineLink({
  apiName: "jobContainsStep",
  one: {
    object: objHikyakuJob,
    metadata: {
      apiName: "steps",
      displayName: "steps",
      pluralDisplayName: "steps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShusetsuStep,
    metadata: {
      apiName: "parentJob",
      displayName: "parentJob",
      pluralDisplayName: "parentJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStepTargetsDocument = defineLink({
  apiName: "stepTargetsDocument",
  one: {
    object: objShusetsuStep,
    metadata: {
      apiName: "targetDocuments",
      displayName: "targetDocuments",
      pluralDisplayName: "targetDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShusetsuBunsho,
    metadata: {
      apiName: "sourceStep",
      displayName: "sourceStep",
      pluralDisplayName: "sourceStep",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDocumentRequiresStamp = defineLink({
  apiName: "documentRequiresStamp",
  one: {
    object: objShusetsuBunsho,
    metadata: {
      apiName: "affixedStamps",
      displayName: "affixedStamps",
      pluralDisplayName: "affixedStamps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShoukyoShoumei,
    metadata: {
      apiName: "requiredByDocument",
      displayName: "requiredByDocument",
      pluralDisplayName: "requiredByDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDocumentSealedInEnvelope = defineLink({
  apiName: "documentSealedInEnvelope",
  one: {
    object: objShusetsuBunsho,
    metadata: {
      apiName: "envelopes",
      displayName: "envelopes",
      pluralDisplayName: "envelopes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHoukaiBukuro,
    metadata: {
      apiName: "containedDocuments",
      displayName: "containedDocuments",
      pluralDisplayName: "containedDocuments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJobSealedByCompletion = defineLink({
  apiName: "jobSealedByCompletion",
  one: {
    object: objHikyakuJob,
    metadata: {
      apiName: "completionSeals",
      displayName: "completionSeals",
      pluralDisplayName: "completionSeals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShuuryouin,
    metadata: {
      apiName: "sealedJob",
      displayName: "sealedJob",
      pluralDisplayName: "sealedJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "hikyakuShusetsuToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "hikyakuShusetsuGovernedRecords",
      displayName: "hikyakuShusetsuGovernedRecords",
      pluralDisplayName: "hikyakuShusetsuGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHikyakuJob,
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
  apiName: "hikyakuShusetsuToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "hikyakuShusetsuDomainItems",
      displayName: "hikyakuShusetsuDomainItems",
      pluralDisplayName: "hikyakuShusetsuDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHikyakuJob,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInitHikyakuJob = defineCreateObjectAction({
  objectType: objHikyakuJob,
  apiName: "init-hikyaku-job",
  displayName: "Initiate Hikyaku Job",
  description: "Creates a new hikyaku job for a legal procedure, validating that the request does not include drafting, amending, signing, or agent-filing actions (G2 boundary).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobStatus: reqStr(),
    principalDid: reqStr(),
    procedureType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureStepEvidence = defineCreateObjectAction({
  objectType: objShusetsuStep,
  apiName: "capture-step-evidence",
  displayName: "Capture Step Evidence",
  description: "Records evidence (photo hash, receipt, timestamp) for a step; a step cannot transition to completed without evidence being captured.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stepIndex: reqInt(),
    stepAction: reqStr(),
    stepStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPurchaseRevenueStamp = defineCreateObjectAction({
  objectType: objShoukyoShoumei,
  apiName: "purchase-revenue-stamp",
  displayName: "Purchase Revenue Stamp",
  description: "Purchases a revenue stamp of the required denomination for a document; the hikyaku affixes but never cancels the stamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stampSerial: reqStr(),
    stampAmountYen: reqDbl(),
    purchasedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAndDispatchEnvelope = defineCreateObjectAction({
  objectType: objHoukaiBukuro,
  apiName: "seal-and-dispatch-envelope",
  displayName: "Seal and Dispatch Envelope",
  description: "Seals the envelope containing documents, records pre- and post-seal hashes, and dispatches via traceable postal service.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sealHash: reqStr(),
    sealedAt: reqTs(),
    dispatchedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRejectIllegibleRequest = defineCreateObjectAction({
  objectType: objHikyakuJob,
  apiName: "reject-illegible-request",
  displayName: "Reject Illegible Request",
  description: "Rejects a job request that contains illegible or non-delegable actions per G3 (appearance, signing, notarization) or G4 (electronic-now procedure guidance).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobStatus: reqStr(),
    principalDid: reqStr(),
    procedureType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyCompletionSeal = defineCreateObjectAction({
  objectType: objShuuryouin,
  apiName: "apply-completion-seal",
  displayName: "Apply Completion Seal",
  description: "Applies the governor's completion seal to a job, verifying that all steps have evidence and the job has reached terminal state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sealDigest: reqStr(),
    sealedAt: reqTs(),
    governorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
