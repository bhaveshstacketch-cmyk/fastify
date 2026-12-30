import Fastify from 'fastify';
import fastifyJwt from '@fastify/jwt';
import databasePlugin from './plugins/database.js';
import userRoutes from './routes/user.routes.js';
import authRoutes from './routes/auth.routes.js';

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

    // Register JWT plugin
    fastify.register(fastifyJwt, {
        secret: process.env.JWT_SECRET,
        sign: { expiresIn: '1h' }
    });

    // Register auth routes
    fastify.register(authRoutes, {
        prefix: '/api/auth'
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

        if (error.statusCode >= 400 && error.statusCode < 500) {
            return reply.code(error.statusCode).send({
                success: false,
                message: error.message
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