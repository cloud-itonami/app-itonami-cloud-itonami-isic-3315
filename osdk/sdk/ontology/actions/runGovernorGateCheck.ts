import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runGovernorGateCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkedAt: {
      displayName: 'CheckedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateReason: {
      displayName: 'GateReason';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateResult: {
      displayName: 'GateResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateType: {
      displayName: 'GateType';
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
    isBlocking: {
      displayName: 'IsBlocking';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposalId: {
      displayName: 'ProposalId';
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
   * Execute the closed-op-allowlist, asset-verification, legal-basis, and unresolved-concern hard gates against a pending proposal.
   */
  export interface Params {
    readonly checkedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateId: ActionParam.PrimitiveType<'string'>;

    readonly gateReason: ActionParam.PrimitiveType<'string'>;

    readonly gateResult: ActionParam.PrimitiveType<'string'>;

    readonly gateType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBlocking?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute the closed-op-allowlist, asset-verification, legal-basis, and unresolved-concern hard gates against a pending proposal.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runGovernorGateCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runGovernorGateCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute the closed-op-allowlist, asset-verification, legal-basis, and unresolved-concern hard gates against a pending proposal.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [checkedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateId
 * @param {ActionParam.PrimitiveType<"string">} gateReason
 * @param {ActionParam.PrimitiveType<"string">} gateResult
 * @param {ActionParam.PrimitiveType<"string">} gateType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBlocking]
 * @param {ActionParam.PrimitiveType<"string">} [proposalId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runGovernorGateCheck extends ActionDefinition<runGovernorGateCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runGovernorGateCheck';
    description: 'Execute the closed-op-allowlist, asset-verification, legal-basis, and unresolved-concern hard gates against a pending proposal.';
    displayName: 'Run Governor Gate Check';
    modifiedEntities: {
      GovernorGate: {
        created: true;
        modified: false;
      };
    };
    parameters: runGovernorGateCheck.ParamsDefinition;
    rid: 'ri.action.run-governor-gate-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-governor-gate-check';

    signatures: runGovernorGateCheck.Signatures;
  };
  apiName: 'runGovernorGateCheck';
  type: 'action';
  unsanitizedApiName: 'run-governor-gate-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const runGovernorGateCheck: runGovernorGateCheck = {
  apiName: 'runGovernorGateCheck',
  type: 'action',
  unsanitizedApiName: 'run-governor-gate-check',
  osdkMetadata: $osdkMetadata,
};
