import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerActorIdentity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorLabel: {
      displayName: 'ActorLabel';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    manifestUri: {
      displayName: 'ManifestUri';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    manifestVersion: {
      displayName: 'ManifestVersion';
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
   * Registers a new actor manifest with its DID composition, establishing the actor's cryptographic identity for the demining-actor boundary.
   */
  export interface Params {
    readonly actorLabel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly manifestUri: ActionParam.PrimitiveType<'string'>;

    readonly manifestVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new actor manifest with its DID composition, establishing the actor's cryptographic identity for the demining-actor boundary.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerActorIdentity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerActorIdentity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new actor manifest with its DID composition, establishing the actor's cryptographic identity for the demining-actor boundary.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} manifestUri
 * @param {ActionParam.PrimitiveType<"string">} manifestVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerActorIdentity extends ActionDefinition<registerActorIdentity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerActorIdentity';
    description: "Registers a new actor manifest with its DID composition, establishing the actor's cryptographic identity for the demining-actor boundary.";
    displayName: 'Register Actor Identity';
    modifiedEntities: {
      ActorManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: registerActorIdentity.ParamsDefinition;
    rid: 'ri.action.register-actor-identity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-actor-identity';

    signatures: registerActorIdentity.Signatures;
  };
  apiName: 'registerActorIdentity';
  type: 'action';
  unsanitizedApiName: 'register-actor-identity';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerActorIdentity: registerActorIdentity = {
  apiName: 'registerActorIdentity',
  type: 'action',
  unsanitizedApiName: 'register-actor-identity',
  osdkMetadata: $osdkMetadata,
};
