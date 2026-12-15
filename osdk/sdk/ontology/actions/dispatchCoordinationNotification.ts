import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchCoordinationNotification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    channel: {
      displayName: 'Channel';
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
    isDelivered: {
      displayName: 'IsDelivered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    messageSubject: {
      displayName: 'MessageSubject';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    notificationId: {
      displayName: 'NotificationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recipientAddress: {
      displayName: 'RecipientAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduleId: {
      displayName: 'ScheduleId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sentAt: {
      displayName: 'SentAt';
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
   * Send a status-change notification to relevant stakeholders about a repair event.
   */
  export interface Params {
    readonly channel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDelivered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly messageSubject: ActionParam.PrimitiveType<'string'>;

    readonly notificationId: ActionParam.PrimitiveType<'string'>;

    readonly recipientAddress: ActionParam.PrimitiveType<'string'>;

    readonly scheduleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sentAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Send a status-change notification to relevant stakeholders about a repair event.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchCoordinationNotification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchCoordinationNotification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Send a status-change notification to relevant stakeholders about a repair event.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} channel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDelivered]
 * @param {ActionParam.PrimitiveType<"string">} messageSubject
 * @param {ActionParam.PrimitiveType<"string">} notificationId
 * @param {ActionParam.PrimitiveType<"string">} recipientAddress
 * @param {ActionParam.PrimitiveType<"string">} [scheduleId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [sentAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchCoordinationNotification extends ActionDefinition<dispatchCoordinationNotification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchCoordinationNotification';
    description: 'Send a status-change notification to relevant stakeholders about a repair event.';
    displayName: 'Dispatch Coordination Notification';
    modifiedEntities: {
      NotificationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchCoordinationNotification.ParamsDefinition;
    rid: 'ri.action.dispatch-coordination-notification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-coordination-notification';

    signatures: dispatchCoordinationNotification.Signatures;
  };
  apiName: 'dispatchCoordinationNotification';
  type: 'action';
  unsanitizedApiName: 'dispatch-coordination-notification';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchCoordinationNotification: dispatchCoordinationNotification = {
  apiName: 'dispatchCoordinationNotification',
  type: 'action',
  unsanitizedApiName: 'dispatch-coordination-notification',
  osdkMetadata: $osdkMetadata,
};
