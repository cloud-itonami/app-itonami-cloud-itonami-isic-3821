export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3821" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-382-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.wastetreatmentopscoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3821" as const;
export const ONTOLOGY_DISPLAY_NAME = "Non-Hazardous Waste Treatment & Disposal Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Back-office ontology for ISIC Rev.4 3821 coordinating waste intake, treatment-phase tracking, advisory routing, and governor decision cycles at non-hazardous waste facilities." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/waste-treatment-ops-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WasteIntakeRecord": "entityId",
  "TreatmentPhase": "entityId",
  "AdvisoryRecommendation": "entityId",
  "GovernorDecision": "entityId",
  "FacilityLogEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-waste-intake": {
    "objectType": "WasteIntakeRecord",
    "primaryKey": "entityId"
  },
  "advance-treatment-phase": {
    "objectType": "TreatmentPhase",
    "primaryKey": "entityId"
  },
  "generate-advisory": {
    "objectType": "AdvisoryRecommendation",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "append-facility-log-entry": {
    "objectType": "FacilityLogEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
