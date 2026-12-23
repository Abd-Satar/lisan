import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  plugins: [
    inferAdditionalFields({
      user: {
        dailyGoal: { type: "number", required: false },
        level: { type: "string", required: false },
        timezone: { type: "string", required: false },
      },
    }),
  ],
});

export const { signIn, signUp, signOut } = authClient;
