import type { CodegenConfig } from '@graphql-codegen/cli';
import { loadEnv } from '@rsbuild/core';

const { parsed } = loadEnv();

const config: CodegenConfig = {
  schema: parsed.PUBLIC_SERVER_URL,
  documents: ['./src/graphql/**/*.ts'],
  generates: {
    './src/graphql/__generated__/': {
      preset: 'client',
      config: {
        useTypeImports: true,
      },
    },
    './src/graphql/__generated__/possibleTypes.json': {
      plugins: ['fragment-matcher'],
    },
  },
};

export default config;
