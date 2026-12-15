import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HikyakuJob } from './HikyakuJob.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ShoukyoShoumei {
  export type PropertyKeys =
    | 'createdAt'
    | 'deliveryConfirmed'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'jobId'
    | 'receiptHash'
    | 'receiptId'
    | 'receivedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly producingJob: $SingleLinkAccessor<HikyakuJob>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeliveryConfirmed'
     */
    readonly deliveryConfirmed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JobId'
     */
    readonly jobId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReceiptHash'
     */
    readonly receiptHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReceiptId'
     */
    readonly receiptId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ReceivedAt'
     */
    readonly receivedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ShoukyoShoumei, ShoukyoShoumei.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShoukyoShoumei.Props = keyof ShoukyoShoumei.Props,
  > = $Osdk.Instance<ShoukyoShoumei, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShoukyoShoumei.Props = keyof ShoukyoShoumei.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ShoukyoShoumei extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ShoukyoShoumei';
  primaryKeyApiName: 'receiptId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ShoukyoShoumei.ObjectSet;
    props: ShoukyoShoumei.Props;
    linksType: ShoukyoShoumei.Links;
    strictProps: ShoukyoShoumei.StrictProps;
    requiredProps: 'receiptId';
    apiName: 'ShoukyoShoumei';
    description: 'A receipt or proof of delivery retained by the messenger as evidence that the document was successfully dispatched and received.';
    displayName: 'Shoukyo Shoumei (Receipt Proof)';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      producingJob: $ObjectMetadata.Link<HikyakuJob, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'receiptId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeliveryConfirmed'
       */
      deliveryConfirmed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JobId'
       */
      jobId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReceiptHash'
       */
      receiptHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReceiptId'
       */
      receiptId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReceivedAt'
       */
      receivedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ShoukyoShoumei';
    status: 'ACTIVE';
    titleProperty: 'receiptId';
    type: 'object';
    visibility: undefined;
  };
}

export const ShoukyoShoumei = {
  type: 'object',
  apiName: 'ShoukyoShoumei',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'receiptId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ShoukyoShoumei',
  },
} satisfies ShoukyoShoumei & { internalDoNotUseMetadata: { rid: string } } as ShoukyoShoumei;
