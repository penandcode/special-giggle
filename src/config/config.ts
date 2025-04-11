import * as dotenv from 'dotenv';

dotenv.config();

export const getArrayConfig = (input?: string): string[] => {
    input = input?.trim();

    return input?.length ? input.split(',').map((value) => value.trim()) : [];

};

export const envConfig = {
    env: process.env.NODE_ENV,
    port: parseInt(process.env.PORT!, 10),
    allowedOrigins: getArrayConfig(process.env.SERVICE_BACKEND_CORE_ALLOWED_ORIGINS),
    jwtSecret: process.env.JWT_SECRET,
    postgresHost: process.env.POSTGRES_HOST,
    postgresPort: parseInt(process.env.POSTGRES_PORT!, 10),
    postgresUser: process.env.POSTGRES_USER,
    postgresPassword: process.env.POSTGRES_PASSWORD,
    postgresDatabase: process.env.POSTGRES_DATABASE,
}
