import { type ClientSchema, a, defineData } from '@aws-amplify/backend';

const schema = a.schema({
  Todo: a
    .model({
      title: a.string().required(),
      content: a.string().required(),
      status: a.enum(['pending', 'in_progress', 'completed']),
      category: a.string().array(),
      owner: a.string(),
    })
    .authorization((allow) => [
      allow.owner().to(['create', 'update', 'delete']),
      allow.authenticated().to(['read'])
    ]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'userPool',
  },
});
