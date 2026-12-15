export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3315" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-331-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.transportequipmentrepairops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3315" as const;
export const ONTOLOGY_DISPLAY_NAME = "Transport Equipment Repair Shop Operations" as const;
export const ONTOLOGY_SUMMARY = "Coordination-only ontology for ISIC Rev.5 3315 repair of transport equipment (ships, aircraft, railway rolling stock) covering asset tracking, repair proposals, governor gates, scheduling, and audit l" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/transport-equipment-repair-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RepairAsset": "assetId",
  "RepairProposal": "proposalId",
  "GovernorGate": "gateId",
  "RepairSchedule": "scheduleId",
  "AuditLedgerEntry": "ledgerEntryId",
  "NotificationRecord": "notificationId"
} as const;
export const ACTION_BINDINGS = {
  "generate-repair-proposal": {
    "objectType": "RepairProposal",
    "primaryKey": "proposalId"
  },
  "run-governor-gate-check": {
    "objectType": "GovernorGate",
    "primaryKey": "gateId"
  },
  "approve-repair-proposal": {
    "objectType": "RepairProposal",
    "primaryKey": "proposalId"
  },
  "schedule-repair-job": {
    "objectType": "RepairSchedule",
    "primaryKey": "scheduleId"
  },
  "dispatch-coordination-notification": {
    "objectType": "NotificationRecord",
    "primaryKey": "notificationId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
