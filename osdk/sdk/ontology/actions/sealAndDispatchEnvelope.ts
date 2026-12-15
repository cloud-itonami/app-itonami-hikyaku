import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sealAndDispatchEnvelope {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchTrackingNumber: {
      displayName: 'DispatchTrackingNumber';
      multiplicity: false;
      nullable: true;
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
    postSealPhotoHash: {
      displayName: 'PostSealPhotoHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    preSealPhotoHash: {
      displayName: 'PreSealPhotoHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sealedAt: {
      displayName: 'SealedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Seal the envelope containing the principal's documents, capture pre- and post-seal photo hashes, and dispatch via tracked mail.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchTrackingNumber?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly envelopeId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly postSealPhotoHash: ActionParam.PrimitiveType<'string'>;

    readonly preSealPhotoHash: ActionParam.PrimitiveType<'string'>;

    readonly sealedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Seal the envelope containing the principal's documents, capture pre- and post-seal photo hashes, and dispatch via tracked mail.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sealAndDispatchEnvelope.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sealAndDispatchEnvelope.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Seal the envelope containing the principal's documents, capture pre- and post-seal photo hashes, and dispatch via tracked mail.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [dispatchTrackingNumber]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} envelopeId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} postSealPhotoHash
 * @param {ActionParam.PrimitiveType<"string">} preSealPhotoHash
 * @param {ActionParam.PrimitiveType<"timestamp">} sealedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sealAndDispatchEnvelope extends ActionDefinition<sealAndDispatchEnvelope.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealAndDispatchEnvelope';
    description: "Seal the envelope containing the principal's documents, capture pre- and post-seal photo hashes, and dispatch via tracked mail.";
    displayName: 'Seal and Dispatch Envelope';
    modifiedEntities: {
      HoukaiBukuro: {
        created: true;
        modified: false;
      };
    };
    parameters: sealAndDispatchEnvelope.ParamsDefinition;
    rid: 'ri.action.seal-and-dispatch-envelope';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seal-and-dispatch-envelope';

    signatures: sealAndDispatchEnvelope.Signatures;
  };
  apiName: 'sealAndDispatchEnvelope';
  type: 'action';
  unsanitizedApiName: 'seal-and-dispatch-envelope';
  osdkMetadata: typeof $osdkMetadata;
}

export const sealAndDispatchEnvelope: sealAndDispatchEnvelope = {
  apiName: 'sealAndDispatchEnvelope',
  type: 'action',
  unsanitizedApiName: 'seal-and-dispatch-envelope',
  osdkMetadata: $osdkMetadata,
};
