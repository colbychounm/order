import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: './src/graphql/schema.json',
  documents: ['./src/graphql/**/*.ts'],
  generates: {
    './src/graphql/__generated__/index.ts': {
      plugins: ['typescript', 'typescript-operations'],
    },
  },
};

export default config;
