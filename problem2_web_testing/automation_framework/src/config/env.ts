/**
 * Centralized environment configuration and route definitions
 * matching the AgriChain wireframe URLs.
 */
export const ENV = {
  baseUrl: process.env.BASE_URL ?? 'https://agrichain.com',
  routes: {
    input: '/qa/input',
    result: '/qa/result',
    login: '/login',
    register: '/register',
  },
} as const;
