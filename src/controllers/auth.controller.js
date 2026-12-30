import * as AuthService from '../services/auth.service.js';

export const buildAuthController = (fastify) => ({

    register: async (request, reply) => {

        const user = await AuthService.registerUser(fastify, request.body);

        return reply.code(201).send({
            success: true,
            message: 'Registration successful',
            data: user
        });
    },

    login: async (request, reply) => {

        const user = await AuthService.verifyUser(fastify, request.body);

        if (!user) {
            return reply.code(401).send({
                success: false,
                message: 'Invalid email or password'
            });
        }

        const token = fastify.jwt.sign({ id: user.id, email: user.email, role: user.role });

        return {
            success: true,
            message: 'Login successful',
            token,
            data: user
        };
    }

});