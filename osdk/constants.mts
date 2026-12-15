export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2513" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-251-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.steamgeneratorplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2513" as const;
export const ONTOLOGY_DISPLAY_NAME = "Steam Generator Plant Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for coordinating industrial steam-generator and boiler manufacturing plant operations including production batches, fabrication scheduling, safety monitoring, and shipment management." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/steam-generator-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "entityId",
  "FabricationSchedule": "entityId",
  "SafetyConcern": "entityId",
  "ShipmentOrder": "entityId",
  "PlantOperator": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "open-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "dispatch-shipment-order": {
    "objectType": "ShipmentOrder",
    "primaryKey": "entityId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "close-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
