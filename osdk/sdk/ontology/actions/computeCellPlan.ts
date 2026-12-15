import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeCellPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectDescriptionCount: {
      displayName: 'EffectDescriptionCount';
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
    hazardousAreaCount: {
      displayName: 'HazardousAreaCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    isExecutable: {
      displayName: 'IsExecutable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    plannedAt: {
      displayName: 'PlannedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    planStatus: {
      displayName: 'PlanStatus';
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
   * Invokes the pure murakumo.cljc planning boundary to produce a :blocked or :ready cell-plan with :mst/put-record effect descriptions.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectDescriptionCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardousAreaCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly isExecutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly plannedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly planStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invokes the pure murakumo.cljc planning boundary to produce a :blocked or :ready cell-plan with :mst/put-record effect descriptions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeCellPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeCellPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invokes the pure murakumo.cljc planning boundary to produce a :blocked or :ready cell-plan with :mst/put-record effect descriptions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} effectDescriptionCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [hazardousAreaCount]
 * @param {ActionParam.PrimitiveType<"boolean">} [isExecutable]
 * @param {ActionParam.PrimitiveType<"timestamp">} plannedAt
 * @param {ActionParam.PrimitiveType<"string">} planStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeCellPlan extends ActionDefinition<computeCellPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeCellPlan';
    description: 'Invokes the pure murakumo.cljc planning boundary to produce a :blocked or :ready cell-plan with :mst/put-record effect descriptions.';
    displayName: 'Compute Cell Plan';
    modifiedEntities: {
      CellPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: computeCellPlan.ParamsDefinition;
    rid: 'ri.action.compute-cell-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-cell-plan';

    signatures: computeCellPlan.Signatures;
  };
  apiName: 'computeCellPlan';
  type: 'action';
  unsanitizedApiName: 'compute-cell-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeCellPlan: computeCellPlan = {
  apiName: 'computeCellPlan',
  type: 'action',
  unsanitizedApiName: 'compute-cell-plan',
  osdkMetadata: $osdkMetadata,
};
