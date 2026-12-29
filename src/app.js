
import Fastify from 'fastify';
import databasePlugin from './plugins/database.js';
import userRoutes from './routes/user.routes.js';

export const buildApp = async () => {

    const fastify = Fastify({
        logger: true
    });

    // Register MySQL plugin
    fastify.register(databasePlugin, {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        waitForConnections: true,
        connectionLimit: 10
    });

    // Register user routes
    fastify.register(userRoutes, {
        prefix: '/api'
    });

    // Centralized error handler
    fastify.setErrorHandler((error, request, reply) => {

        if (error.code === 'ER_DUP_ENTRY') {
            return reply.code(409).send({
                success: false,
                message: 'Email already exists'
            });
        }

        fastify.log.error(error);

        return reply.code(500).send({
            success: false,
            message: 'Internal server error'
        });
    });

    return fastify;
};
