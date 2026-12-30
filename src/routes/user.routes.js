
import { buildUserController } from '../controllers/user.controller.js';
import { authenticate, adminOnly, selfOrAdmin } from '../middleware/auth.middleware.js';

import {
    createUserSchema,
    updateUserSchema,
    userIdSchema
} from '../validators/user.validator.js';

export default async function userRoutes(fastify) {

    fastify.addHook('onRequest', authenticate);

    const controller = buildUserController(fastify);

    // GET ALL USERS
     fastify.get('/users', { preHandler: adminOnly }, controller.getUsers);

    // GET USER BY ID
    fastify.get('/users/:id', {
        schema: userIdSchema,
        preHandler: selfOrAdmin
    }, controller.getUser);

    // CREATE USER
    fastify.post('/users', {
        schema: createUserSchema,
        preHandler: adminOnly
    }, controller.createUser);

    // UPDATE USER
    fastify.put('/users/:id', {
        schema: { ...userIdSchema, ...updateUserSchema },
        preHandler: selfOrAdmin
    }, controller.updateUser);

    // DELETE USER
    fastify.delete('/users/:id', {
        schema: userIdSchema,
        preHandler: adminOnly
    }, controller.deleteUser);

}
