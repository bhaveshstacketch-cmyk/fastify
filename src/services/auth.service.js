import bcrypt from 'bcrypt';

export const registerUser = async (fastify, { name, email, password }) => {

    const hash = await bcrypt.hash(password, 10);

    const [result] = await fastify.mysql.pool
        .promise()
        .execute(
            'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
            [name, email, hash]
        );

    return { id: result.insertId, name, email };
};

export const verifyUser = async (fastify, { email, password }) => {

    const [rows] = await fastify.mysql.pool
        .promise()
        .execute(
            'SELECT id, name, email, password, role FROM users WHERE email = ?',
            [email]
        );

    const user = rows[0];

    if (!user || !user.password) {
        return null;
    }

    const matches = await bcrypt.compare(password, user.password);

    if (!matches) {
        return null;
    }

    return { id: user.id, name: user.name, email: user.email, role: user.role };
};