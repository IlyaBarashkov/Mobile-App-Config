export default () => ({
    port: +(process.env.PORT || 3000),
    database: {
        host: process.env.DATABASE_HOST,
        port: Number(process.env.DATABASE_PORT),
        user: process.env.DATABASE_USER,
        password: process.env.DATABASE_PASSWORD,
        name: process.env.DATABASE_NAME,
        sync: Boolean(process.env.DATABASE_SYNC),
    },
    redis: {
        host: process.env.REDIS_HOST,
        port: process.env.EDIS_PORT,
    },
    urls: {
        backendEntryPoint: process.env.BACKEND_ENTRY_POINT_URL,
        notifications: process.env.NOTIFICATIONS_URL,
        assets: process.env.ASSETS_URL?.split(','),
        definitions: process.env.DEFINITIONS_URL?.split(','),
    },
});
