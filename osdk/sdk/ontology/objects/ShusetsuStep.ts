import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HikyakuJob } from './HikyakuJob.js';
import type { Shuuryouin } from './Shuuryouin.js';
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

export namespace ShusetsuStep {
  export type PropertyKeys =
    | 'completedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'evidenceCaptured'
    | 'evidenceHash'
    | 'executionMode'
    | 'governanceStatus'
    | 'jobId'
    | 'orderIndex'
    | 'stepId'
    | 'stepKind'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentJob: $SingleLinkAccessor<HikyakuJob>;
    readonly stampsUsed: Shuuryouin.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompletedAt'
     */
    readonly completedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvidenceCaptured'
     */
    readonly evidenceCaptured: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvidenceHash'
     */
    readonly evidenceHash: $PropType['string'] | undefined;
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
     *   display name: 'OrderIndex'
     */
    readonly orderIndex: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StepId'
     */
    readonly stepId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StepKind'
     */
    readonly stepKind: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ShusetsuStep, ShusetsuStep.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShusetsuStep.Props = keyof ShusetsuStep.Props,
  > = $Osdk.Instance<ShusetsuStep, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShusetsuStep.Props = keyof ShusetsuStep.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ShusetsuStep extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ShusetsuStep';
  primaryKeyApiName: 'stepId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ShusetsuStep.ObjectSet;
    props: ShusetsuStep.Props;
    linksType: ShusetsuStep.Links;
    strictProps: ShusetsuStep.StrictProps;
    requiredProps: 'stepId';
    apiName: 'ShusetsuStep';
    description: 'A single step in the messenger workflow (buy stamp, affix, seal, dispatch, retain receipt). Each step requires evidence before it can be marked complete.';
    displayName: 'Shusetsu Step';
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
      parentJob: $ObjectMetadata.Link<HikyakuJob, false>;
      stampsUsed: $ObjectMetadata.Link<Shuuryouin, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'stepId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompletedAt'
       */
      completedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvidenceCaptured'
       */
      evidenceCaptured: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvidenceHash'
       */
      evidenceHash: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'OrderIndex'
       */
      orderIndex: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StepId'
       */
      stepId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StepKind'
       */
      stepKind: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ShusetsuStep';
    status: 'ACTIVE';
    titleProperty: 'stepId';
    type: 'object';
    visibility: undefined;
  };
}

export const ShusetsuStep = {
  type: 'object',
  apiName: 'ShusetsuStep',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'stepId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ShusetsuStep',
  },
} satisfies ShusetsuStep & { internalDoNotUseMetadata: { rid: string } } as ShusetsuStep;
