import { buildAuthController } from '../controllers/auth.controller.js';
import { registerSchema, loginSchema } from '../validators/auth.validator.js';

export default async function authRoutes(fastify) {

    const controller = buildAuthController(fastify);

    fastify.post('/register', { schema: registerSchema }, controller.register);

    fastify.post('/login', { schema: loginSchema }, controller.login);

}