import express from "express";
import cors from "cors";
import http from "http";
import { ApolloServer } from "@apollo/server";
import { ApolloServerPluginDrainHttpServer } from "@apollo/server/plugin/drainHttpServer";
import { ApolloServerPluginInlineTraceDisabled } from "@apollo/server/plugin/disabled";
import { expressMiddleware } from "@as-integrations/express5";
import { loadResolvers, loadSchemas } from "./utils";
import { buildSubgraphSchema } from "@apollo/subgraph";

const app = express();
const httpServer = http.createServer(app);

const server = new ApolloServer({
  schema: buildSubgraphSchema({
    typeDefs: loadSchemas('./graphql/**/*.{graphql,gql}'),
    resolvers: (await loadResolvers('./graphql/**/resolver.ts')) as any,
  }),
  formatError(formattedError) {
    return { success: false, error: formattedError.extensions?.code || 500, message: formattedError.message };
  },
  plugins: [ApolloServerPluginDrainHttpServer({ httpServer }), ApolloServerPluginInlineTraceDisabled()],
});

await server.start();

app.use(cors<cors.CorsRequest>(), express.urlencoded({ extended: true }), express.json({ limit: '50mb' }));

app.use(
  '/graphql',
  expressMiddleware(server, {
    context: async ({ req }) => ({ token: req.headers.authorization }),
  })
);
await new Promise<void>((resolve) => httpServer.listen({ port: 3000 }, resolve));
console.log(`🚀 Server ready at https://localhost:${3000}/`);