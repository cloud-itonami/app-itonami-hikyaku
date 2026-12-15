import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rejectIllegibleRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentScope: {
      displayName: 'ConsentScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentState: {
      displayName: 'CurrentState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    envelopeId: {
      displayName: 'EnvelopeId';
      multiplicity: false;
      nullable: true;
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
      nullable: false;
      type: 'string';
    };
    principalDid: {
      displayName: 'PrincipalDid';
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
   * Reject a job request that contains prohibited operations (:draft, :amend, :sign, :seal, :file-as-agent, :advise) per governor rule G2.
   */
  export interface Params {
    readonly consentScope: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentState: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly envelopeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jobId: ActionParam.PrimitiveType<'string'>;

    readonly principalDid: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reject a job request that contains prohibited operations (:draft, :amend, :sign, :seal, :file-as-agent, :advise) per governor rule G2.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rejectIllegibleRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rejectIllegibleRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Reject a job request that contains prohibited operations (:draft, :amend, :sign, :seal, :file-as-agent, :advise) per governor rule G2.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} consentScope
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentState
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [envelopeId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jobId
 * @param {ActionParam.PrimitiveType<"string">} principalDid
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rejectIllegibleRequest extends ActionDefinition<rejectIllegibleRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rejectIllegibleRequest';
    description: 'Reject a job request that contains prohibited operations (:draft, :amend, :sign, :seal, :file-as-agent, :advise) per governor rule G2.';
    displayName: 'Reject Illegible Request';
    modifiedEntities: {
      HikyakuJob: {
        created: true;
        modified: false;
      };
    };
    parameters: rejectIllegibleRequest.ParamsDefinition;
    rid: 'ri.action.reject-illegible-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reject-illegible-request';

    signatures: rejectIllegibleRequest.Signatures;
  };
  apiName: 'rejectIllegibleRequest';
  type: 'action';
  unsanitizedApiName: 'reject-illegible-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const rejectIllegibleRequest: rejectIllegibleRequest = {
  apiName: 'rejectIllegibleRequest',
  type: 'action',
  unsanitizedApiName: 'reject-illegible-request',
  osdkMetadata: $osdkMetadata,
};
