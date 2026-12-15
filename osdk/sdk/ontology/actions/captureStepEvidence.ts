import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureStepEvidence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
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
    evidenceCaptured: {
      displayName: 'EvidenceCaptured';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    evidenceHash: {
      displayName: 'EvidenceHash';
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
    jobId: {
      displayName: 'JobId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    orderIndex: {
      displayName: 'OrderIndex';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    stepId: {
      displayName: 'StepId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stepKind: {
      displayName: 'StepKind';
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
   * Record the evidence hash for a step. A step cannot be completed without evidence — this is the core invariant of the state machine.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evidenceCaptured: ActionParam.PrimitiveType<'boolean'>;

    readonly evidenceHash: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jobId?: ActionParam.PrimitiveType<'string'> | null;

    readonly orderIndex?: ActionParam.PrimitiveType<'integer'> | null;

    readonly stepId: ActionParam.PrimitiveType<'string'>;

    readonly stepKind: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record the evidence hash for a step. A step cannot be completed without evidence — this is the core invariant of the state machine.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureStepEvidence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureStepEvidence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record the evidence hash for a step. A step cannot be completed without evidence — this is the core invariant of the state machine.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} evidenceCaptured
 * @param {ActionParam.PrimitiveType<"string">} evidenceHash
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [jobId]
 * @param {ActionParam.PrimitiveType<"integer">} [orderIndex]
 * @param {ActionParam.PrimitiveType<"string">} stepId
 * @param {ActionParam.PrimitiveType<"string">} stepKind
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureStepEvidence extends ActionDefinition<captureStepEvidence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureStepEvidence';
    description: 'Record the evidence hash for a step. A step cannot be completed without evidence — this is the core invariant of the state machine.';
    displayName: 'Capture Step Evidence';
    modifiedEntities: {
      ShusetsuStep: {
        created: true;
        modified: false;
      };
    };
    parameters: captureStepEvidence.ParamsDefinition;
    rid: 'ri.action.capture-step-evidence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-step-evidence';

    signatures: captureStepEvidence.Signatures;
  };
  apiName: 'captureStepEvidence';
  type: 'action';
  unsanitizedApiName: 'capture-step-evidence';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureStepEvidence: captureStepEvidence = {
  apiName: 'captureStepEvidence',
  type: 'action',
  unsanitizedApiName: 'capture-step-evidence',
  osdkMetadata: $osdkMetadata,
};
