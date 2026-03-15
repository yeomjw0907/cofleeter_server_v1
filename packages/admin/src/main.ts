import { bootstrap } from 'common';
import { config } from './config.js';
import { ServerModule } from './server.module.js';

bootstrap(ServerModule, [], { prefix: 'admin_sess:', secret: config.SESSION_SECRET }, config.URL_PREFIX).catch(
  (err: unknown) => {
    console.error(err);
  },
);
