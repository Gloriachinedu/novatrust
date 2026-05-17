export const env = {
  firebase: {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN!,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID!,
  },
  trustlessWork: {
    apiUrl: process.env.NEXT_PUBLIC_TRUSTLESS_API_URL ?? "https://api.trustlesswork.com",
    apiUrlDev: process.env.NEXT_PUBLIC_TRUSTLESS_API_URL_DEV ?? "https://dev.api.trustlesswork.com",
    apiKey: process.env.NEXT_PUBLIC_API_KEY!,
    network: process.env.NEXT_PUBLIC_TRUSTLESS_NETWORK ?? "testnet",
  },
  hasura: {
    graphqlUrl: process.env.NEXT_PUBLIC_HASURA_GRAPHQL_URL ?? "http://localhost:8080/v1/graphql",
  },
  backendUrl: process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:3000",
} as const;
