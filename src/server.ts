import Fastify from "fastify";

const fastify = Fastify({
  logger: {
    transport: {
      target: "pino-pretty",
      options: {
        colorize: true,
        translateTime: "SYS:standard",
        ignore: "pid,hostname,reqId,req.host,req.remoteAddress,req.remotePort",
      },
    },
  },
});

await fastify.register(import("@fastify/swagger"));
await fastify.register(import("@fastify/swagger-ui"), {
  routePrefix: "/docs",
  uiConfig: {
    docExpansion: "full",
    deepLinking: false,
  },
});

fastify.get("/api/hello", async (request, reply) => {
  return { hello: "world" };
});

fastify.get("/api/error-1", async (request, reply) => {
  return reply
    .headers({ "Content-Type": "application/json" })
    .code(200)
    .send('{ hello: "world"');
});

fastify.get("/api/error-2", async (request, reply) => {
  return reply
    .code(404)
    .send({ message: "Internal server error 73465khsdgskdghg" });
});

fastify.get("/api/user", async (request, reply) => {
  const { headers } = request;
  if (!headers.authorization) {
    return reply
      .code(401)
      .send({ message: "Unauthorized - Access token required" });
  }

  return reply.code(200).send({
    message: "User authenticated successfully",
    user: { id: 1, name: "John Doe" },
  });
});

fastify.post("/api/say-hi", async (request, reply) => {
  const { body } = request;
  // @ts-ignore
  const message = body && "message" in body ? body.message : undefined;
  if (!message) {
    return reply.code(400).send({ message: "Message is required" });
  }
  return reply.code(200).send({
    message: `Du skrev: ${message}`,
  });
});

fastify.get("/api/slow", async (request, reply) => {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  return { hello: "world" };
});

fastify.get("/api/maybe-error", async (request, reply) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const error = Math.random() > 0.2;
  if (error) {
    return reply.code(500).send({ message: "Internal server error" });
  }
  return { hello: "world" };
});

const start = async () => {
  try {
    await fastify.listen({ port: 3000 });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
