import { IOutboxEvent } from "datacenter-lib-common-ts"
import { UserSubscriptionResourceInstanceType } from "."
import { IUserSubscriptionInstancePostPayload, IUserSubscriptionPostPayload } from "./dto"

// tipos de outbox_events
// subsistemas podem extender seus tipos (este caso aqui é um deles)
export const OutboxEventTypeLmClientIntegrator = {
  subscriptionCreate: 'lmci:subscription_create', // solicitando um novo (emitido por um cliente integrador - nenhum cliente usando ainda)
  subscriptionResourceInstanceAssign: 'lmci:subscription_resource_instance_assign', // solicitando um novo (emitido por um cliente integrador - vddetect_db)
} as const
export type OutboxEventTypeLmClientIntegrator = typeof OutboxEventTypeLmClientIntegrator[keyof typeof OutboxEventTypeLmClientIntegrator]

// payload de cada tipo que vai no campo "payload" do registro no banco da tabela outbox_events
// subsistemas podem extender seus payload de acordo com seus OutboxEventType (estes casos aqui sao dessa natureza)

export interface IOutboxEventPayloadLmClientIntegratorSubscriptionCreate extends IUserSubscriptionPostPayload {

}

export interface IOutboxEventPayloadLmClientIntegratorSubscriptionResourceInstanceAssign<
  /**
   * prop IUserSubscriptionInstancePostPayload.resourceInstanceType
   */
  T = UserSubscriptionResourceInstanceType
> extends IUserSubscriptionInstancePostPayload<T> {
  subscriptionUuid: string
}

// representa o registro na tabela outbox_events pra quem vai integrar via outbox
// o lm nao cria esse modelo no seu banco, deve ser usado pelo cliente integrador
// o agent do lm consome esse modelo a partir do banco do integrador
export interface IOutboxEventLmClientIntegrator<
  /**
   * prop IOutboxEventPayloadLmClientIntegratorSubscriptionResourceInstanceAssign.IUserSubscriptionInstancePostPayload.resourceInstanceType
   */
  T = UserSubscriptionResourceInstanceType
> extends IOutboxEvent<
  // o sistema integrador solicita a criacao de uma assinatura ou atribuicao de uma instancia de recurso a uma assinatura ja existente
  // por hora nenhum integrador esta solicitando criacao de assinatura
  // a unica via que ha uma solicitacao de assinatura é pelo agent do proprio lm pra o usuario do datacenter quando ha uma configuracao default no hubsettings 
  typeof OutboxEventTypeLmClientIntegrator.subscriptionCreate | typeof OutboxEventTypeLmClientIntegrator.subscriptionResourceInstanceAssign,
  IOutboxEventPayloadLmClientIntegratorSubscriptionCreate | IOutboxEventPayloadLmClientIntegratorSubscriptionResourceInstanceAssign<T>
> {

}