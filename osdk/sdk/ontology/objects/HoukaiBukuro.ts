import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ShusetsuBunsho } from './ShusetsuBunsho.js';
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

export namespace HoukaiBukuro {
  export type PropertyKeys =
    | 'createdAt'
    | 'dispatchTrackingNumber'
    | 'egressPermitted'
    | 'envelopeId'
    | 'executionMode'
    | 'governanceStatus'
    | 'postSealPhotoHash'
    | 'preSealPhotoHash'
    | 'sealedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly dispatchJobs: HikyakuJob.ObjectSet;
    readonly documents: ShusetsuBunsho.ObjectSet;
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
     *   display name: 'DispatchTrackingNumber'
     */
    readonly dispatchTrackingNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnvelopeId'
     */
    readonly envelopeId: $PropType['string'];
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
     *   display name: 'PostSealPhotoHash'
     */
    readonly postSealPhotoHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PreSealPhotoHash'
     */
    readonly preSealPhotoHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SealedAt'
     */
    readonly sealedAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<HoukaiBukuro, HoukaiBukuro.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HoukaiBukuro.Props = keyof HoukaiBukuro.Props,
  > = $Osdk.Instance<HoukaiBukuro, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HoukaiBukuro.Props = keyof HoukaiBukuro.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HoukaiBukuro extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HoukaiBukuro';
  primaryKeyApiName: 'envelopeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HoukaiBukuro.ObjectSet;
    props: HoukaiBukuro.Props;
    linksType: HoukaiBukuro.Links;
    strictProps: HoukaiBukuro.StrictProps;
    requiredProps: 'envelopeId';
    apiName: 'HoukaiBukuro';
    description: "A sealed envelope containing the principal's documents, with photo-hash evidence captured before and after sealing.";
    displayName: 'Houkai Bukuro (Sealed Envelope)';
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
      dispatchJobs: $ObjectMetadata.Link<HikyakuJob, true>;
      documents: $ObjectMetadata.Link<ShusetsuBunsho, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'envelopeId';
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
       *   display name: 'DispatchTrackingNumber'
       */
      dispatchTrackingNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnvelopeId'
       */
      envelopeId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'PostSealPhotoHash'
       */
      postSealPhotoHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PreSealPhotoHash'
       */
      preSealPhotoHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SealedAt'
       */
      sealedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.HoukaiBukuro';
    status: 'ACTIVE';
    titleProperty: 'envelopeId';
    type: 'object';
    visibility: undefined;
  };
}

export const HoukaiBukuro = {
  type: 'object',
  apiName: 'HoukaiBukuro',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'envelopeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HoukaiBukuro',
  },
} satisfies HoukaiBukuro & { internalDoNotUseMetadata: { rid: string } } as HoukaiBukuro;
