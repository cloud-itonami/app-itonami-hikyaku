import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ShusetsuStep } from './ShusetsuStep.js';
import type { ShoukyoShoumei } from './ShoukyoShoumei.js';
import type { HoukaiBukuro } from './HoukaiBukuro.js';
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

export namespace HikyakuJob {
  export type PropertyKeys =
    | 'consentScope'
    | 'createdAt'
    | 'currentState'
    | 'egressPermitted'
    | 'envelopeId'
    | 'executionMode'
    | 'governanceStatus'
    | 'jobId'
    | 'principalDid'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly dispatchedEnvelope: $SingleLinkAccessor<HoukaiBukuro>;
    readonly receipts: ShoukyoShoumei.ObjectSet;
    readonly steps: ShusetsuStep.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConsentScope'
     */
    readonly consentScope: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentState'
     */
    readonly currentState: $PropType['string'] | undefined;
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
    readonly envelopeId: $PropType['string'] | undefined;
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
    readonly jobId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PrincipalDid'
     */
    readonly principalDid: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<HikyakuJob, HikyakuJob.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HikyakuJob.Props = keyof HikyakuJob.Props,
  > = $Osdk.Instance<HikyakuJob, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HikyakuJob.Props = keyof HikyakuJob.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HikyakuJob extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HikyakuJob';
  primaryKeyApiName: 'jobId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HikyakuJob.ObjectSet;
    props: HikyakuJob.Props;
    linksType: HikyakuJob.Links;
    strictProps: HikyakuJob.StrictProps;
    requiredProps: 'jobId';
    apiName: 'HikyakuJob';
    description: "A single messenger engagement that chains together document logistics steps under a principal's consent, governed by the G1–G8 governor rules.";
    displayName: 'Hikyaku Job';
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
      dispatchedEnvelope: $ObjectMetadata.Link<HoukaiBukuro, false>;
      receipts: $ObjectMetadata.Link<ShoukyoShoumei, true>;
      steps: $ObjectMetadata.Link<ShusetsuStep, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'jobId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConsentScope'
       */
      consentScope: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentState'
       */
      currentState: $PropertyDef<'string', 'nullable', 'single'>;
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
      envelopeId: $PropertyDef<'string', 'nullable', 'single'>;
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
      jobId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PrincipalDid'
       */
      principalDid: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.HikyakuJob';
    status: 'ACTIVE';
    titleProperty: 'jobId';
    type: 'object';
    visibility: undefined;
  };
}

export const HikyakuJob = {
  type: 'object',
  apiName: 'HikyakuJob',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'jobId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HikyakuJob',
  },
} satisfies HikyakuJob & { internalDoNotUseMetadata: { rid: string } } as HikyakuJob;
