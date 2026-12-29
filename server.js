
import 'dotenv/config';
import { buildApp } from './src/app.js';

const start = async () => {

    const fastify = await buildApp();

    try {

        await fastify.listen({
            port: Number(process.env.APP_PORT) || 3001,
            host: '127.0.0.1'
        });

    } catch (error) {

        fastify.log.error(error);
        process.exit(1);

    }

};

start();
