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
  description: "Common governed interface for cloud-itonami/app-itonami-hikyaku under ADR-2608130100 and ADR-0093.",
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

export const objHikyakuJob = defineObject({
  apiName: "HikyakuJob",
  displayName: "Hikyaku Job",
  pluralDisplayName: "Hikyaku Jobs",
  description: "A single messenger engagement that chains together document logistics steps under a principal's consent, governed by the G1–G8 governor rules.",
  primaryKeyPropertyApiName: "jobId",
  titlePropertyApiName: "jobId",
  implementsInterfaces: interfaceMapping,
  properties: {
    jobId: str(),
    principalDid: str(),
    consentScope: str(),
    currentState: str(),
    envelopeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShusetsuStep = defineObject({
  apiName: "ShusetsuStep",
  displayName: "Shusetsu Step",
  pluralDisplayName: "Shusetsu Steps",
  description: "A single step in the messenger workflow (buy stamp, affix, seal, dispatch, retain receipt). Each step requires evidence before it can be marked complete.",
  primaryKeyPropertyApiName: "stepId",
  titlePropertyApiName: "stepId",
  implementsInterfaces: interfaceMapping,
  properties: {
    stepId: str(),
    stepKind: str(),
    evidenceHash: str(),
    evidenceCaptured: bool(),
    completedAt: ts(),
    orderIndex: int(),
    jobId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShuuryouin = defineObject({
  apiName: "Shuuryouin",
  displayName: "Shuuryouin (Revenue Stamp)",
  pluralDisplayName: "Shuuryouin (Revenue Stamp)s",
  description: "A revenue stamp (収入印紙) purchased by the messenger for affixing to taxable documents. The messenger never cancels the stamp.",
  primaryKeyPropertyApiName: "stampId",
  titlePropertyApiName: "stampId",
  implementsInterfaces: interfaceMapping,
  properties: {
    stampId: str(),
    denomination: int(),
    purchasedAt: ts(),
    affixedToDocumentId: str(),
    cancelledByPrincipal: bool(),
    stepId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHoukaiBukuro = defineObject({
  apiName: "HoukaiBukuro",
  displayName: "Houkai Bukuro (Sealed Envelope)",
  pluralDisplayName: "Houkai Bukuro (Sealed Envelope)s",
  description: "A sealed envelope containing the principal's documents, with photo-hash evidence captured before and after sealing.",
  primaryKeyPropertyApiName: "envelopeId",
  titlePropertyApiName: "envelopeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    envelopeId: str(),
    preSealPhotoHash: str(),
    postSealPhotoHash: str(),
    sealedAt: ts(),
    dispatchTrackingNumber: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShusetsuBunsho = defineObject({
  apiName: "ShusetsuBunsho",
  displayName: "Shusetsu Bunsho (Document)",
  pluralDisplayName: "Shusetsu Bunsho (Document)s",
  description: "A physical document belonging to the principal that the messenger transports. The messenger never drafts, amends, signs, or seals this document.",
  primaryKeyPropertyApiName: "documentId",
  titlePropertyApiName: "documentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    documentId: str(),
    documentType: str(),
    requiresStamp: bool(),
    requiresPrincipalCancellation: bool(),
    delegable: bool(),
    envelopeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShoukyoShoumei = defineObject({
  apiName: "ShoukyoShoumei",
  displayName: "Shoukyo Shoumei (Receipt Proof)",
  pluralDisplayName: "Shoukyo Shoumei (Receipt Proof)s",
  description: "A receipt or proof of delivery retained by the messenger as evidence that the document was successfully dispatched and received.",
  primaryKeyPropertyApiName: "receiptId",
  titlePropertyApiName: "receiptId",
  implementsInterfaces: interfaceMapping,
  properties: {
    receiptId: str(),
    receiptHash: str(),
    receivedAt: ts(),
    deliveryConfirmed: bool(),
    jobId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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
  manyForeignKeyProperty: "jobId",
});

export const linkStepUsesStamp = defineLink({
  apiName: "stepUsesStamp",
  one: {
    object: objShusetsuStep,
    metadata: {
      apiName: "stampsUsed",
      displayName: "stampsUsed",
      pluralDisplayName: "stampsUsed",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShuuryouin,
    metadata: {
      apiName: "consumingStep",
      displayName: "consumingStep",
      pluralDisplayName: "consumingStep",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "stepId",
});

export const linkEnvelopeContainsDocument = defineLink({
  apiName: "envelopeContainsDocument",
  one: {
    object: objHoukaiBukuro,
    metadata: {
      apiName: "documents",
      displayName: "documents",
      pluralDisplayName: "documents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShusetsuBunsho,
    metadata: {
      apiName: "containingEnvelope",
      displayName: "containingEnvelope",
      pluralDisplayName: "containingEnvelope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "envelopeId",
});

export const linkJobProducesReceipt = defineLink({
  apiName: "jobProducesReceipt",
  one: {
    object: objHikyakuJob,
    metadata: {
      apiName: "receipts",
      displayName: "receipts",
      pluralDisplayName: "receipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShoukyoShoumei,
    metadata: {
      apiName: "producingJob",
      displayName: "producingJob",
      pluralDisplayName: "producingJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkEnvelopeDispatchedViaJob = defineLink({
  apiName: "envelopeDispatchedViaJob",
  one: {
    object: objHoukaiBukuro,
    metadata: {
      apiName: "dispatchJobs",
      displayName: "dispatchJobs",
      pluralDisplayName: "dispatchJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHikyakuJob,
    metadata: {
      apiName: "dispatchedEnvelope",
      displayName: "dispatchedEnvelope",
      pluralDisplayName: "dispatchedEnvelope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "envelopeId",
});

export const actionInitHikyakuJob = defineCreateObjectAction({
  objectType: objHikyakuJob,
  apiName: "init-hikyaku-job",
  displayName: "Initialize Hikyaku Job",
  description: "Initialize a new messenger job with a principal's DID and signed consent scope. Transitions the job to the 'init' state.",
  status: "active",
  parameterConfiguration: {
    jobId: reqStr(),
    principalDid: reqStr(),
    consentScope: reqStr(),
    currentState: reqStr(),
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
  description: "Record the evidence hash for a step. A step cannot be completed without evidence — this is the core invariant of the state machine.",
  status: "active",
  parameterConfiguration: {
    stepId: reqStr(),
    stepKind: reqStr(),
    evidenceHash: reqStr(),
    evidenceCaptured: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPurchaseRevenueStamp = defineCreateObjectAction({
  objectType: objShuuryouin,
  apiName: "purchase-revenue-stamp",
  displayName: "Purchase Revenue Stamp",
  description: "Record the purchase of a revenue stamp (収入印紙) at the designated counter. The messenger buys but never cancels.",
  status: "active",
  parameterConfiguration: {
    stampId: reqStr(),
    denomination: reqInt(),
    purchasedAt: reqTs(),
    affixedToDocumentId: reqStr(),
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
  description: "Seal the envelope containing the principal's documents, capture pre- and post-seal photo hashes, and dispatch via tracked mail.",
  status: "active",
  parameterConfiguration: {
    envelopeId: reqStr(),
    preSealPhotoHash: reqStr(),
    postSealPhotoHash: reqStr(),
    sealedAt: reqTs(),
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
  description: "Reject a job request that contains prohibited operations (:draft, :amend, :sign, :seal, :file-as-agent, :advise) per governor rule G2.",
  status: "active",
  parameterConfiguration: {
    jobId: reqStr(),
    principalDid: reqStr(),
    consentScope: reqStr(),
    currentState: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
