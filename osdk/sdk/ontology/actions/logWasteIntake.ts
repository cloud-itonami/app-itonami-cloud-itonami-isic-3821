import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logWasteIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    arrivalTimestamp: {
      displayName: 'ArrivalTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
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
    intakeVolumeCubicMeters: {
      displayName: 'IntakeVolumeCubicMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isHazardousFlag: {
      displayName: 'IsHazardousFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    materialClassification: {
      displayName: 'MaterialClassification';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceFacilityId: {
      displayName: 'SourceFacilityId';
      multiplicity: false;
      nullable: true;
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
   * Create a new waste intake record capturing volume, material classification, and arrival metadata for a non-hazardous waste delivery.
   */
  export interface Params {
    readonly arrivalTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeVolumeCubicMeters: ActionParam.PrimitiveType<'double'>;

    readonly isHazardousFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly materialClassification: ActionParam.PrimitiveType<'string'>;

    readonly sourceFacilityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new waste intake record capturing volume, material classification, and arrival metadata for a non-hazardous waste delivery.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logWasteIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logWasteIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new waste intake record capturing volume, material classification, and arrival metadata for a non-hazardous waste delivery.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} arrivalTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} intakeVolumeCubicMeters
 * @param {ActionParam.PrimitiveType<"boolean">} [isHazardousFlag]
 * @param {ActionParam.PrimitiveType<"string">} materialClassification
 * @param {ActionParam.PrimitiveType<"string">} [sourceFacilityId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logWasteIntake extends ActionDefinition<logWasteIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logWasteIntake';
    description: 'Create a new waste intake record capturing volume, material classification, and arrival metadata for a non-hazardous waste delivery.';
    displayName: 'Log Waste Intake';
    modifiedEntities: {
      WasteIntakeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logWasteIntake.ParamsDefinition;
    rid: 'ri.action.log-waste-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-waste-intake';

    signatures: logWasteIntake.Signatures;
  };
  apiName: 'logWasteIntake';
  type: 'action';
  unsanitizedApiName: 'log-waste-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const logWasteIntake: logWasteIntake = {
  apiName: 'logWasteIntake',
  type: 'action',
  unsanitizedApiName: 'log-waste-intake',
  osdkMetadata: $osdkMetadata,
};
