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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-3821 under ADR-2608130100 and ADR-0093.",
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

export const objWasteIntakeRecord = defineObject({
  apiName: "WasteIntakeRecord",
  displayName: "Waste Intake Record",
  pluralDisplayName: "Waste Intake Records",
  description: "A logged intake event at a non-hazardous waste treatment or disposal facility, capturing volume, material classification, and arrival metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    intakeVolumeCubicMeters: dbl(),
    materialClassification: str(),
    arrivalTimestamp: ts(),
    sourceFacilityId: str(),
    isHazardousFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreatmentPhase = defineObject({
  apiName: "TreatmentPhase",
  displayName: "Treatment Phase",
  pluralDisplayName: "Treatment Phases",
  description: "A discrete processing phase within the waste treatment pipeline (sorting, composting, incineration-without-hazmat, landfill cell placement).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    startedAt: ts(),
    completedAt: ts(),
    outputMassTons: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisoryRecommendation = defineObject({
  apiName: "AdvisoryRecommendation",
  displayName: "Advisory Recommendation",
  pluralDisplayName: "Advisory Recommendations",
  description: "An advisory output from the WasteOpsAdvisor component recommending operational adjustments or routing decisions for a treatment phase.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recommendationText: str(),
    confidenceScore: dbl(),
    generatedAt: ts(),
    advisorModelVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A decision record produced by the WasteTreatmentOpsGovernor, representing approve, hold, or reject outcomes in the state-graph decision cycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    decidedAt: ts(),
    humanApproverId: str(),
    governorStateHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFacilityLogEntry = defineObject({
  apiName: "FacilityLogEntry",
  displayName: "Facility Log Entry",
  pluralDisplayName: "Facility Log Entrys",
  description: "An immutable audit-ledger entry recording operational events at the treatment/disposal facility for regulatory transparency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventDescription: str(),
    loggedAt: ts(),
    operatorId: str(),
    isRegulatoryReportable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIntakeFeedsTreatmentPhase = defineLink({
  apiName: "intakeFeedsTreatmentPhase",
  one: {
    object: objWasteIntakeRecord,
    metadata: {
      apiName: "treatmentPhases",
      displayName: "treatmentPhases",
      pluralDisplayName: "treatmentPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentPhase,
    metadata: {
      apiName: "sourceIntakeRecords",
      displayName: "sourceIntakeRecords",
      pluralDisplayName: "sourceIntakeRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTreatmentPhaseHasAdvisory = defineLink({
  apiName: "treatmentPhaseHasAdvisory",
  one: {
    object: objTreatmentPhase,
    metadata: {
      apiName: "advisoryRecommendations",
      displayName: "advisoryRecommendations",
      pluralDisplayName: "advisoryRecommendations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvisoryRecommendation,
    metadata: {
      apiName: "treatmentPhase",
      displayName: "treatmentPhase",
      pluralDisplayName: "treatmentPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvisoryInformsGovernorDecision = defineLink({
  apiName: "advisoryInformsGovernorDecision",
  one: {
    object: objAdvisoryRecommendation,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "advisoryRecommendation",
      displayName: "advisoryRecommendation",
      pluralDisplayName: "advisoryRecommendation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionLoggedInFacilityEntry = defineLink({
  apiName: "governorDecisionLoggedInFacilityEntry",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "facilityLogEntries",
      displayName: "facilityLogEntries",
      pluralDisplayName: "facilityLogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacilityLogEntry,
    metadata: {
      apiName: "governorDecision",
      displayName: "governorDecision",
      pluralDisplayName: "governorDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntakeRecordedInFacilityLog = defineLink({
  apiName: "intakeRecordedInFacilityLog",
  one: {
    object: objWasteIntakeRecord,
    metadata: {
      apiName: "facilityLogEntries",
      displayName: "facilityLogEntries",
      pluralDisplayName: "facilityLogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacilityLogEntry,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogWasteIntake = defineCreateObjectAction({
  objectType: objWasteIntakeRecord,
  apiName: "log-waste-intake",
  displayName: "Log Waste Intake",
  description: "Create a new waste intake record capturing volume, material classification, and arrival metadata for a non-hazardous waste delivery.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    intakeVolumeCubicMeters: reqDbl(),
    materialClassification: reqStr(),
    arrivalTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceTreatmentPhase = defineCreateObjectAction({
  objectType: objTreatmentPhase,
  apiName: "advance-treatment-phase",
  displayName: "Advance Treatment Phase",
  description: "Mark a treatment phase as started or completed, recording output mass and updating the phase lifecycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateAdvisory = defineCreateObjectAction({
  objectType: objAdvisoryRecommendation,
  apiName: "generate-advisory",
  displayName: "Generate Advisory Recommendation",
  description: "Produce an advisory recommendation for a treatment phase based on current intake volumes and phase throughput data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recommendationText: reqStr(),
    confidenceScore: reqDbl(),
    generatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Log an approve, hold, or reject decision from the WasteTreatmentOpsGovernor, including human-approval interrupt metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    decidedAt: reqTs(),
    humanApproverId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendFacilityLogEntry = defineCreateObjectAction({
  objectType: objFacilityLogEntry,
  apiName: "append-facility-log-entry",
  displayName: "Append Facility Log Entry",
  description: "Add an immutable audit-ledger entry to the facility operational log for regulatory transparency and traceability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventDescription: reqStr(),
    loggedAt: reqTs(),
    operatorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
