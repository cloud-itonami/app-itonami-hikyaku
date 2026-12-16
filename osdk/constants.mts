export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hikyaku" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hikyaku-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hikyakushusetsu" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHikyaku" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hikyaku Shusetsu Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the hikyaku (messenger) layer that purchases revenue stamps, seals envelopes, and dispatches legal documents step-by-step with evidence preservation, governed by Kotoba S-form invariants." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "hikyakuShusetsuToRepositoryAnchor",
    "fromObject": "HikyakuJob",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "hikyakuShusetsuToCanonicalParent",
    "fromObject": "HikyakuJob",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/hikyaku-shusetsu-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HikyakuJob": "entityId",
  "ShusetsuStep": "entityId",
  "ShusetsuBunsho": "entityId",
  "ShoukyoShoumei": "entityId",
  "HoukaiBukuro": "entityId",
  "Shuuryouin": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "init-hikyaku-job": {
    "objectType": "HikyakuJob",
    "primaryKey": "entityId"
  },
  "capture-step-evidence": {
    "objectType": "ShusetsuStep",
    "primaryKey": "entityId"
  },
  "purchase-revenue-stamp": {
    "objectType": "ShoukyoShoumei",
    "primaryKey": "entityId"
  },
  "seal-and-dispatch-envelope": {
    "objectType": "HoukaiBukuro",
    "primaryKey": "entityId"
  },
  "reject-illegible-request": {
    "objectType": "HikyakuJob",
    "primaryKey": "entityId"
  },
  "apply-completion-seal": {
    "objectType": "Shuuryouin",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
