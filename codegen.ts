
import type { CodegenConfig } from '@graphql-codegen/cli';
 
const config: CodegenConfig = {
  schema: './graphql/**/*.{graphql,gql}',
  generates: {
    './resolvers-types.ts': {
      config: {
        useIndexSignature: true,
        avoidOptionals: false,
        enumsAsTypes: true,
        defaultMapper: 'Partial<{T}>',

      },
      plugins: ['typescript', 'typescript-resolvers'],
    },
  },
};
export default config;