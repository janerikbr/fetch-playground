import Fastify from "fastify";
const fastify = Fastify({
    logger: true,
});
await fastify.register(import("@fastify/swagger"));
await fastify.register(import("@fastify/swagger-ui"), {
    routePrefix: "/docs",
    uiConfig: {
        docExpansion: "full",
        deepLinking: false,
    },
});
fastify.get("/api/data", async (request, reply) => {
    return { hello: "world" };
});
const start = async () => {
    try {
        await fastify.listen({ port: 3000 });
    }
    catch (err) {
        fastify.log.error(err);
        process.exit(1);
    }
};
start();
