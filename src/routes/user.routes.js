
import { buildUserController } from '../controllers/user.controller.js';

import {
    createUserSchema,
    updateUserSchema,
    userIdSchema
} from '../validators/user.validator.js';

export default async function userRoutes(fastify) {

    const controller = buildUserController(fastify);

    // GET ALL USERS
    fastify.get('/users', controller.getUsers);

    // GET USER BY ID
    fastify.get('/users/:id', {
        schema: userIdSchema
    }, controller.getUser);

    // CREATE USER
    fastify.post('/users', {
        schema: createUserSchema
    }, controller.createUser);

    // UPDATE USER
    fastify.put('/users/:id', {
        schema: {
            ...userIdSchema,
            ...updateUserSchema
        }
    }, controller.updateUser);

    // DELETE USER
    fastify.delete('/users/:id', {
        schema: userIdSchema
    }, controller.deleteUser);

}
