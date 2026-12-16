import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ratifyJurisdictionInstrument {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    effectiveFrom: {
      displayName: 'EffectiveFrom';
      multiplicity: false;
      nullable: true;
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
    instrumentCode: {
      displayName: 'InstrumentCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRatified: {
      displayName: 'IsRatified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdictionName: {
      displayName: 'JurisdictionName';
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
    ratifiedAt: {
      displayName: 'RatifiedAt';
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
   * Marks a jurisdiction instrument as ratified, enabling actor manifests to be governed under its authority.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveFrom?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly instrumentCode: ActionParam.PrimitiveType<'string'>;

    readonly isRatified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdictionName: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly ratifiedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a jurisdiction instrument as ratified, enabling actor manifests to be governed under its authority.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ratifyJurisdictionInstrument.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ratifyJurisdictionInstrument.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a jurisdiction instrument as ratified, enabling actor manifests to be governed under its authority.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveFrom]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} instrumentCode
 * @param {ActionParam.PrimitiveType<"boolean">} [isRatified]
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionName
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} ratifiedAt
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ratifyJurisdictionInstrument extends ActionDefinition<ratifyJurisdictionInstrument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ratifyJurisdictionInstrument';
    description: 'Marks a jurisdiction instrument as ratified, enabling actor manifests to be governed under its authority.';
    displayName: 'Ratify Jurisdiction Instrument';
    modifiedEntities: {
      JurisdictionInstrument: {
        created: true;
        modified: false;
      };
    };
    parameters: ratifyJurisdictionInstrument.ParamsDefinition;
    rid: 'ri.action.ratify-jurisdiction-instrument';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ratify-jurisdiction-instrument';

    signatures: ratifyJurisdictionInstrument.Signatures;
  };
  apiName: 'ratifyJurisdictionInstrument';
  type: 'action';
  unsanitizedApiName: 'ratify-jurisdiction-instrument';
  osdkMetadata: typeof $osdkMetadata;
}

export const ratifyJurisdictionInstrument: ratifyJurisdictionInstrument = {
  apiName: 'ratifyJurisdictionInstrument',
  type: 'action',
  unsanitizedApiName: 'ratify-jurisdiction-instrument',
  osdkMetadata: $osdkMetadata,
};
