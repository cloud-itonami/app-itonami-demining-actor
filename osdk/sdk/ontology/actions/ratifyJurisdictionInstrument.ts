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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crosswalkRef: {
      displayName: 'CrosswalkRef';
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
    instrumentName: {
      displayName: 'InstrumentName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isInForce: {
      displayName: 'IsInForce';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ratifiedAt: {
      displayName: 'RatifiedAt';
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
   * Records a new jurisdiction instrument or updates its in-force status for a given jurisdiction.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crosswalkRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly instrumentName: ActionParam.PrimitiveType<'string'>;

    readonly isInForce?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly ratifiedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new jurisdiction instrument or updates its in-force status for a given jurisdiction.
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
 * Records a new jurisdiction instrument or updates its in-force status for a given jurisdiction.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [crosswalkRef]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} instrumentName
 * @param {ActionParam.PrimitiveType<"boolean">} [isInForce]
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} ratifiedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ratifyJurisdictionInstrument extends ActionDefinition<ratifyJurisdictionInstrument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ratifyJurisdictionInstrument';
    description: 'Records a new jurisdiction instrument or updates its in-force status for a given jurisdiction.';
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
