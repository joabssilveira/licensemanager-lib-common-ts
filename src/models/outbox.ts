import { IOutboxEvent } from "datacenter-lib-common-ts"
import { IUserSubscriptionInstancePostPayload, IUserSubscriptionPostPayload } from "./dto"

// tipos de outbox_events
// subsistemas podem extender seus tipos (este caso aqui é um deles)
export const OutboxEventTypeLm = {
  subscriptionCreate: 'subscription_create', // solicitando um novo (emitido por vddetect_db)
  subscriptionResourceInstanceAssign: 'subscription_resource_instance_assign', // solicitando um novo (emitido por vddetect_db)
  
  subscriptionSaved: 'subscription_saved', // notificando que foi atualizado (criado ou alterado | emitido por licensemanager_db)
} as const
export type OutboxEventTypeLm = typeof OutboxEventTypeLm[keyof typeof OutboxEventTypeLm]

// payload de cada tipo que vai no campo "payload" do registro no banco da tabela outbox_events
// subsistemas podem extender seus payload de acordo com seus OutboxEventType (estes casos aqui sao dessa natureza)

export interface IOutboxEventPayloadLmSubscriptionCreate extends IUserSubscriptionPostPayload {

}

export interface IOutboxEventPayloadLmSubscriptionResourceInstanceAssign extends IUserSubscriptionInstancePostPayload {
  subscriptionUuid: string
}

export interface IOutboxEventPayloadLmSubscriptionSaved {
  uuid: string,
}

// representa o registro na tabela outbox_events
// subsistemas que extendem OutboxEventType devem extender mudando o T e o P, ja que seus tipos serao diferentes (este caso aqui é um deles)
// licensemanager-lib-dao-ts.outboxEventModelLm usa na criacao do objeto
// licensemanager-lib-dao-sequelize-ts usa no IModel
export interface IOutboxEventLm extends IOutboxEvent<
  // hoje essa interface so é usada pelo license manager (no que diz respeito a essa lib ts) pra emitir outbox_event do tipo subscriptionSaved
  // como o lm nao emite os outros tipos definidos aqui, apenas consome (no agent em go), nao existe a necessidade de coloca-los
  // no go é diferente, como o agent consome os outros tipos, la esta completo
  typeof OutboxEventTypeLm.subscriptionSaved,
  // ...logo o payload tambem deve ser limitado a IOutboxEventPayloadSubscriptionSaved
  IOutboxEventPayloadLmSubscriptionSaved
> {
  
}