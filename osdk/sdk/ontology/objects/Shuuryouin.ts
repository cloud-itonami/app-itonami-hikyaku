import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ShusetsuStep } from './ShusetsuStep.js';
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

export namespace Shuuryouin {
  export type PropertyKeys =
    | 'affixedToDocumentId'
    | 'cancelledByPrincipal'
    | 'createdAt'
    | 'denomination'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'purchasedAt'
    | 'stampId'
    | 'stepId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly consumingStep: $SingleLinkAccessor<ShusetsuStep>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AffixedToDocumentId'
     */
    readonly affixedToDocumentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CancelledByPrincipal'
     */
    readonly cancelledByPrincipal: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Denomination'
     */
    readonly denomination: $PropType['integer'] | undefined;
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
     *   display name: 'PurchasedAt'
     */
    readonly purchasedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StampId'
     */
    readonly stampId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StepId'
     */
    readonly stepId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<Shuuryouin, Shuuryouin.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Shuuryouin.Props = keyof Shuuryouin.Props,
  > = $Osdk.Instance<Shuuryouin, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Shuuryouin.Props = keyof Shuuryouin.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Shuuryouin extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Shuuryouin';
  primaryKeyApiName: 'stampId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Shuuryouin.ObjectSet;
    props: Shuuryouin.Props;
    linksType: Shuuryouin.Links;
    strictProps: Shuuryouin.StrictProps;
    requiredProps: 'stampId';
    apiName: 'Shuuryouin';
    description: 'A revenue stamp (収入印紙) purchased by the messenger for affixing to taxable documents. The messenger never cancels the stamp.';
    displayName: 'Shuuryouin (Revenue Stamp)';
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
      consumingStep: $ObjectMetadata.Link<ShusetsuStep, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'stampId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AffixedToDocumentId'
       */
      affixedToDocumentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CancelledByPrincipal'
       */
      cancelledByPrincipal: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Denomination'
       */
      denomination: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'PurchasedAt'
       */
      purchasedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StampId'
       */
      stampId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StepId'
       */
      stepId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.Shuuryouin';
    status: 'ACTIVE';
    titleProperty: 'stampId';
    type: 'object';
    visibility: undefined;
  };
}

export const Shuuryouin = {
  type: 'object',
  apiName: 'Shuuryouin',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'stampId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Shuuryouin',
  },
} satisfies Shuuryouin & { internalDoNotUseMetadata: { rid: string } } as Shuuryouin;
