import path from "node:path";
import fs from "fs";
import gql from "graphql-tag";
import { mergeResolvers } from "@graphql-tools/merge";

export function loadSchemas(globPattern = '/') {
  return getPaths(globPattern).flatMap((p) => {
    const schema = fs.readFileSync(path.resolve(p), { encoding: 'utf8' });
    if (!schema.trim().length) return [];

    return gql(schema);
  });
}

export async function loadResolvers(globPattern = '/') {
  const resolvers = (await Promise.all(getPaths(globPattern).map(async (p) => (await import(p))?.resolvers))).filter(Boolean);
  return mergeResolvers(resolvers);
}
export function getPaths(globPattern = '/', filter?: (stats: path.ParsedPath, index: number) => boolean) {
  const servicesDir = path.resolve('src', globPattern);
  return fs.globSync(servicesDir).filter((p, index) => (typeof filter === 'function' ? filter(path.parse(p), index) : true));
}