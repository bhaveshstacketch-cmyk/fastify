
export const createUserSchema = {
    body: {
        type: 'object',
        required: ['name', 'email'],
        additionalProperties: false,
        properties: {
            name: {
                type: 'string',
                minLength: 2,
                maxLength: 100
            },
            email: {
                type: 'string',
                format: 'email',
                maxLength: 150
            }
        }
    }
};

export const updateUserSchema = createUserSchema;

export const userIdSchema = {
    params: {
        type: 'object',
        required: ['id'],
        properties: {
            id: {
                type: 'integer',
                minimum: 1
            }
        }
    }
};
