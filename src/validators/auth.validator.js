export const registerSchema = {
    body: {
        type: 'object',
        required: ['name', 'email', 'password'],
        additionalProperties: false,
        properties: {
            name: { type: 'string', minLength: 2, maxLength: 100 },
            email: { type: 'string', format: 'email', maxLength: 150 },
            password: { type: 'string', minLength: 8, maxLength: 72 }
        }
    }
};

export const loginSchema = {
    body: {
        type: 'object',
        required: ['email', 'password'],
        additionalProperties: false,
        properties: {
            email: { type: 'string', format: 'email', maxLength: 150 },
            password: { type: 'string', minLength: 1, maxLength: 72 }
        }
    }
};