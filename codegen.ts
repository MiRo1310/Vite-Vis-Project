import { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  schema: "http://localhost:5095/graphql",
  documents: ["src/api/**/*.ts", "src/**/*.vue", "src/**/*.ts", "src/composables/querys/**/*.ts"],
  importExtension: ".ts",
  generates: {
    "./src/api/gql/": {
      preset: "client",
      config: {
        scalars: {
          UUID: "string",
          Decimal: "number",
          Float: "number",
          DateTime: "string",
          Date: "string",
          Time: "string",
          Boolean: "boolean",
          String: "string",
          Int: "number",
          LocalDate: "string",
        },
      },
    },
  },
};

export default config;
