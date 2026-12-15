import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appendFacilityLogEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eventDescription: {
      displayName: 'EventDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRegulatoryReportable: {
      displayName: 'IsRegulatoryReportable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    loggedAt: {
      displayName: 'LoggedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Add an immutable audit-ledger entry to the facility operational log for regulatory transparency and traceability.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventDescription: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRegulatoryReportable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly loggedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly operatorId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Add an immutable audit-ledger entry to the facility operational log for regulatory transparency and traceability.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appendFacilityLogEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appendFacilityLogEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Add an immutable audit-ledger entry to the facility operational log for regulatory transparency and traceability.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} eventDescription
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRegulatoryReportable]
 * @param {ActionParam.PrimitiveType<"timestamp">} loggedAt
 * @param {ActionParam.PrimitiveType<"string">} operatorId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appendFacilityLogEntry extends ActionDefinition<appendFacilityLogEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendFacilityLogEntry';
    description: 'Add an immutable audit-ledger entry to the facility operational log for regulatory transparency and traceability.';
    displayName: 'Append Facility Log Entry';
    modifiedEntities: {
      FacilityLogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: appendFacilityLogEntry.ParamsDefinition;
    rid: 'ri.action.append-facility-log-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'append-facility-log-entry';

    signatures: appendFacilityLogEntry.Signatures;
  };
  apiName: 'appendFacilityLogEntry';
  type: 'action';
  unsanitizedApiName: 'append-facility-log-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const appendFacilityLogEntry: appendFacilityLogEntry = {
  apiName: 'appendFacilityLogEntry',
  type: 'action',
  unsanitizedApiName: 'append-facility-log-entry',
  osdkMetadata: $osdkMetadata,
};
