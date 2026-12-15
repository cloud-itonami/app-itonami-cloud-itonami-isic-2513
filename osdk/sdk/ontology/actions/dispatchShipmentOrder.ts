import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchShipmentOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    carrier: {
      displayName: 'Carrier';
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
    destination: {
      displayName: 'Destination';
      multiplicity: false;
      nullable: false;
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
    isDispatched: {
      displayName: 'IsDispatched';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shippingDate: {
      displayName: 'ShippingDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalWeightKg: {
      displayName: 'TotalWeightKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Marks a shipment order as dispatched and records the carrier and shipping date.
   */
  export interface Params {
    readonly carrier: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destination: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDispatched?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shippingDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalWeightKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a shipment order as dispatched and records the carrier and shipping date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchShipmentOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchShipmentOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a shipment order as dispatched and records the carrier and shipping date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} carrier
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destination
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDispatched]
 * @param {ActionParam.PrimitiveType<"timestamp">} shippingDate
 * @param {ActionParam.PrimitiveType<"double">} [totalWeightKg]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchShipmentOrder extends ActionDefinition<dispatchShipmentOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchShipmentOrder';
    description: 'Marks a shipment order as dispatched and records the carrier and shipping date.';
    displayName: 'Dispatch Shipment Order';
    modifiedEntities: {
      ShipmentOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchShipmentOrder.ParamsDefinition;
    rid: 'ri.action.dispatch-shipment-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-shipment-order';

    signatures: dispatchShipmentOrder.Signatures;
  };
  apiName: 'dispatchShipmentOrder';
  type: 'action';
  unsanitizedApiName: 'dispatch-shipment-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchShipmentOrder: dispatchShipmentOrder = {
  apiName: 'dispatchShipmentOrder',
  type: 'action',
  unsanitizedApiName: 'dispatch-shipment-order',
  osdkMetadata: $osdkMetadata,
};
