
export const getAllUsers = async (fastify) => {

    const [rows] = await fastify.mysql.pool
        .promise()
        .execute('SELECT id, name, email, role, created_at, updated_at FROM users ORDER BY id DESC');

    return rows;
};

export const getUserById = async (fastify, id) => {

    const [rows] = await fastify.mysql.pool
        .promise()
        .execute(
            'SELECT id, name, email, role, created_at, updated_at FROM users WHERE id = ?',
            [id]
        );

    return rows[0] || null;
};

export const createUser = async (fastify, userData) => {

    const [result] = await fastify.mysql.pool
        .promise()
        .execute(
            'INSERT INTO users (name, email) VALUES (?, ?)',
            [userData.name, userData.email]
        );

    return getUserById(fastify, result.insertId);
};

export const updateUser = async (fastify, id, userData) => {

    await fastify.mysql.pool
        .promise()
        .execute(
            'UPDATE users SET name = ?, email = ? WHERE id = ?',
            [userData.name, userData.email, id]
        );

    return getUserById(fastify, id);
};

export const deleteUser = async (fastify, id) => {

    const [result] = await fastify.mysql.pool
        .promise()
        .execute(
            'DELETE FROM users WHERE id = ?',
            [id]
        );

    return result.affectedRows > 0;
};
