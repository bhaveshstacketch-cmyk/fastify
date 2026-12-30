export const authenticate = async (request) => {
    await request.jwtVerify();
};

export const adminOnly = async (request, reply) => {
    if (request.user.role !== 'admin') {
        return reply.code(403).send({ success: false, message: 'Access denied' });
    }
};

export const selfOrAdmin = async (request, reply) => {
    const isSelf = request.user.id === Number(request.params.id);

    if (!isSelf && request.user.role !== 'admin') {
        return reply.code(403).send({ success: false, message: 'Access denied' });
    }
};