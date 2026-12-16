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
    affixedToDocument: {
      displayName: 'AffixedToDocument';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    cancelledByPrincipal: {
      displayName: 'CancelledByPrincipal';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    purchasedAt: {
      displayName: 'PurchasedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    stampAmountYen: {
      displayName: 'StampAmountYen';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    stampSerial: {
      displayName: 'StampSerial';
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
   * Purchases a revenue stamp of the required denomination for a document; the hikyaku affixes but never cancels the stamp.
   */
  export interface Params {
    readonly affixedToDocument?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly cancelledByPrincipal?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly purchasedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly stampAmountYen: ActionParam.PrimitiveType<'double'>;

    readonly stampSerial: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Purchases a revenue stamp of the required denomination for a document; the hikyaku affixes but never cancels the stamp.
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
 * Purchases a revenue stamp of the required denomination for a document; the hikyaku affixes but never cancels the stamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [affixedToDocument]
 * @param {ActionParam.PrimitiveType<"boolean">} [cancelledByPrincipal]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} purchasedAt
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} stampAmountYen
 * @param {ActionParam.PrimitiveType<"string">} stampSerial
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface purchaseRevenueStamp extends ActionDefinition<purchaseRevenueStamp.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'purchaseRevenueStamp';
    description: 'Purchases a revenue stamp of the required denomination for a document; the hikyaku affixes but never cancels the stamp.';
    displayName: 'Purchase Revenue Stamp';
    modifiedEntities: {
      ShoukyoShoumei: {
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
