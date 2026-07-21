import dotenv from "dotenv";

dotenv.config();

// Lazy getters so values are read after dotenv has populated process.env.
export const ENV = {
  get databaseUrl() { return process.env.DATABASE_URL ?? ""; },
  get jwtSecret() { return process.env.JWT_SECRET ?? ""; },
  get adminSecretKey() { return process.env.ADMIN_SECRET_KEY ?? ""; },
  get aisApiKey() { return process.env.AIS_API_KEY ?? ""; },
  get forgeApiUrl() { return process.env.BUILT_IN_FORGE_API_URL ?? ""; },
  get forgeApiKey() { return process.env.BUILT_IN_FORGE_API_KEY ?? ""; },
  get llmModel() { return process.env.LLM_MODEL ?? "deepseek-chat"; },
  get ownerOpenId() { return process.env.OWNER_OPEN_ID ?? ""; },
  get ownerName() { return process.env.OWNER_NAME ?? ""; },
  get appId() { return process.env.VITE_APP_ID ?? ""; },
  get oauthServerUrl() { return process.env.OAUTH_SERVER_URL ?? ""; },
  get port() { return Number(process.env.PORT ?? 3000); },
  get nodeEnv() { return process.env.NODE_ENV ?? "development"; },
  get isProduction() { return process.env.NODE_ENV === "production"; },
};

export default ENV;