export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hikyaku" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hikyaku-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hikyakushusetsu" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHikyaku" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hikyaku Shusetsu Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the hikyaku (messenger) layer that performs physical document logistics — purchasing revenue stamps, affixing envelopes, sealing, and dispatching via tracked mail — while enforcing the bo" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hikyaku-shusetsu-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HikyakuJob": "jobId",
  "ShusetsuStep": "stepId",
  "Shuuryouin": "stampId",
  "HoukaiBukuro": "envelopeId",
  "ShusetsuBunsho": "documentId",
  "ShoukyoShoumei": "receiptId"
} as const;
export const ACTION_BINDINGS = {
  "init-hikyaku-job": {
    "objectType": "HikyakuJob",
    "primaryKey": "jobId"
  },
  "capture-step-evidence": {
    "objectType": "ShusetsuStep",
    "primaryKey": "stepId"
  },
  "purchase-revenue-stamp": {
    "objectType": "Shuuryouin",
    "primaryKey": "stampId"
  },
  "seal-and-dispatch-envelope": {
    "objectType": "HoukaiBukuro",
    "primaryKey": "envelopeId"
  },
  "reject-illegible-request": {
    "objectType": "HikyakuJob",
    "primaryKey": "jobId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
