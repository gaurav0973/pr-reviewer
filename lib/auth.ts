import { prisma } from './db';
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from 'better-auth/next-js';

const rawAppUrl =
    process.env.BETTER_AUTH_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    "https://prism.mauryai.in";

const appUrl = rawAppUrl.replace(/\/+$/, "");

export const auth = betterAuth({
    baseURL: appUrl,
    trustedOrigins: [
        "https://prism.mauryai.in",
        "https://pr-reviewer-ochre.vercel.app",
        "http://localhost:3000",
        ...(process.env.BETTER_AUTH_URL ? [process.env.BETTER_AUTH_URL] : []),
        ...(process.env.NEXT_PUBLIC_APP_URL ? [process.env.NEXT_PUBLIC_APP_URL] : []),
    ],
    database: prismaAdapter(prisma, {
        provider: "postgresql", // or "mysql", "postgresql", ...etc
    }),
    socialProviders: {
        github: {
            clientId: process.env.GITHUB_CLIENT_ID as string,
            clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
            mapProfileToUser: async (profile) => ({
                email: profile.email ?? `${profile.id}@user.noreply.github.com`,
                name: profile.name ?? profile.login
            })
        },

    },

    // allows you to use cookies for authentication in Next.js
    plugins: [nextCookies()],
});