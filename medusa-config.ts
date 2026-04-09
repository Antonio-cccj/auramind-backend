import { loadEnv, defineConfig, Modules } from '@medusajs/framework/utils'

loadEnv(process.env.NODE_ENV || 'development', process.cwd())

module.exports = defineConfig({
  projectConfig: {
    databaseUrl: process.env.DATABASE_URL,
    redisUrl: process.env.REDIS_URL,
    http: {
      storeCors: process.env.STORE_CORS!,
      adminCors: process.env.ADMIN_CORS!,
      authCors: process.env.AUTH_CORS!,
      jwtSecret: process.env.JWT_SECRET || "supersecret",
      cookieSecret: process.env.COOKIE_SECRET || "supersecret",
    },
  },
  admin: {
    // Admin 面板在 /app 路由下访问
    backendUrl: process.env.MEDUSA_BACKEND_URL || "http://localhost:9000",
  },
  modules: [
    // PayPal 支付模块（获取密钥后启用）
    // {
    //   resolve: "@medusajs/payment-paypal",
    //   options: {
    //     sandbox: process.env.PAYPAL_SANDBOX === "true",
    //     clientId: process.env.PAYPAL_CLIENT_ID,
    //     clientSecret: process.env.PAYPAL_CLIENT_SECRET,
    //   },
    // },
  ],
})
