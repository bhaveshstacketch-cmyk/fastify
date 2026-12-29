
import * as UserService from '../services/user.service.js';

export const buildUserController = (fastify) => ({

    // GET ALL USERS
    getUsers: async (request, reply) => {

        const users = await UserService.getAllUsers(fastify);

        return {
            success: true,
            data: users
        };
    },


    // GET USER BY ID
    getUser: async (request, reply) => {

        const user = await UserService.getUserById(
            fastify,
            request.params.id
        );

        if (!user) {
            return reply.code(404).send({
                success: false,
                message: 'User not found'
            });
        }

        return {
            success: true,
            data: user
        };
    },


    // CREATE USER
    createUser: async (request, reply) => {

        const user = await UserService.createUser(
            fastify,
            request.body
        );

        return reply.code(201).send({
            success: true,
            message: 'User created successfully',
            data: user
        });
    },


    // UPDATE USER
    updateUser: async (request, reply) => {

        const id = request.params.id;

        const existingUser = await UserService.getUserById(
            fastify,
            id
        );

        if (!existingUser) {
            return reply.code(404).send({
                success: false,
                message: 'User not found'
            });
        }

        const user = await UserService.updateUser(
            fastify,
            id,
            request.body
        );

        return {
            success: true,
            message: 'User updated successfully',
            data: user
        };
    },


    // DELETE USER
    deleteUser: async (request, reply) => {

        const deleted = await UserService.deleteUser(
            fastify,
            request.params.id
        );

        if (!deleted) {
            return reply.code(404).send({
                success: false,
                message: 'User not found'
            });
        }

        return {
            success: true,
            message: 'User deleted successfully'
        };
    }

});
