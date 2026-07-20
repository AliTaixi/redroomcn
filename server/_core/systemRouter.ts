import { router, publicProcedure } from "./trpc";
import { ENV } from "./env";

/**
 * Platform-level procedures. The client never calls trpc.system.* in this
 * repo, so this only needs to exist and expose basic health info.
 */
export const systemRouter = router({
  health: publicProcedure.query(() => ({
    ok: true,
    time: new Date().toISOString(),
  })),
  info: publicProcedure.query(() => ({
    name: "Redroom",
    env: ENV.nodeEnv,
    version: "2.4.1",
  })),
});

export default systemRouter;