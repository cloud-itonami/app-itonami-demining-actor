import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace classifyHazardousArea {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    areaCode: {
      displayName: 'AreaCode';
      multiplicity: false;
      nullable: false;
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
    latitude: {
      displayName: 'Latitude';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    longitude: {
      displayName: 'Longitude';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    riskLevel: {
      displayName: 'RiskLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    surveyedAt: {
      displayName: 'SurveyedAt';
      multiplicity: false;
      nullable: true;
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
   * Creates or updates a hazardous area record with risk level classification and geospatial coordinates.
   */
  export interface Params {
    readonly areaCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly latitude: ActionParam.PrimitiveType<'double'>;

    readonly longitude: ActionParam.PrimitiveType<'double'>;

    readonly riskLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly surveyedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a hazardous area record with risk level classification and geospatial coordinates.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: classifyHazardousArea.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<classifyHazardousArea.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a hazardous area record with risk level classification and geospatial coordinates.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} areaCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} latitude
 * @param {ActionParam.PrimitiveType<"double">} longitude
 * @param {ActionParam.PrimitiveType<"integer">} [riskLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [surveyedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface classifyHazardousArea extends ActionDefinition<classifyHazardousArea.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifyHazardousArea';
    description: 'Creates or updates a hazardous area record with risk level classification and geospatial coordinates.';
    displayName: 'Classify Hazardous Area';
    modifiedEntities: {
      HazardousAreaRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: classifyHazardousArea.ParamsDefinition;
    rid: 'ri.action.classify-hazardous-area';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'classify-hazardous-area';

    signatures: classifyHazardousArea.Signatures;
  };
  apiName: 'classifyHazardousArea';
  type: 'action';
  unsanitizedApiName: 'classify-hazardous-area';
  osdkMetadata: typeof $osdkMetadata;
}

export const classifyHazardousArea: classifyHazardousArea = {
  apiName: 'classifyHazardousArea',
  type: 'action',
  unsanitizedApiName: 'classify-hazardous-area',
  osdkMetadata: $osdkMetadata,
};
