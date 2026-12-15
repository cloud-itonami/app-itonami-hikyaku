import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace purchaseRevenueStamp {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affixedToDocumentId: {
      displayName: 'AffixedToDocumentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cancelledByPrincipal: {
      displayName: 'CancelledByPrincipal';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    denomination: {
      displayName: 'Denomination';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    purchasedAt: {
      displayName: 'PurchasedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    stampId: {
      displayName: 'StampId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stepId: {
      displayName: 'StepId';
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
   * Record the purchase of a revenue stamp (収入印紙) at the designated counter. The messenger buys but never cancels.
   */
  export interface Params {
    readonly affixedToDocumentId: ActionParam.PrimitiveType<'string'>;

    readonly cancelledByPrincipal?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly denomination: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly purchasedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly stampId: ActionParam.PrimitiveType<'string'>;

    readonly stepId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record the purchase of a revenue stamp (収入印紙) at the designated counter. The messenger buys but never cancels.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: purchaseRevenueStamp.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<purchaseRevenueStamp.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record the purchase of a revenue stamp (収入印紙) at the designated counter. The messenger buys but never cancels.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} affixedToDocumentId
 * @param {ActionParam.PrimitiveType<"boolean">} [cancelledByPrincipal]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} denomination
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} purchasedAt
 * @param {ActionParam.PrimitiveType<"string">} stampId
 * @param {ActionParam.PrimitiveType<"string">} [stepId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface purchaseRevenueStamp extends ActionDefinition<purchaseRevenueStamp.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'purchaseRevenueStamp';
    description: 'Record the purchase of a revenue stamp (収入印紙) at the designated counter. The messenger buys but never cancels.';
    displayName: 'Purchase Revenue Stamp';
    modifiedEntities: {
      Shuuryouin: {
        created: true;
        modified: false;
      };
    };
    parameters: purchaseRevenueStamp.ParamsDefinition;
    rid: 'ri.action.purchase-revenue-stamp';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'purchase-revenue-stamp';

    signatures: purchaseRevenueStamp.Signatures;
  };
  apiName: 'purchaseRevenueStamp';
  type: 'action';
  unsanitizedApiName: 'purchase-revenue-stamp';
  osdkMetadata: typeof $osdkMetadata;
}

export const purchaseRevenueStamp: purchaseRevenueStamp = {
  apiName: 'purchaseRevenueStamp',
  type: 'action',
  unsanitizedApiName: 'purchase-revenue-stamp',
  osdkMetadata: $osdkMetadata,
};
