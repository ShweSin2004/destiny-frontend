import NextAuth, { AuthOptions } from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import CredentialsProvider from 'next-auth/providers/credentials'
import { authAPI } from "@/api/login"

export const authOptions: AuthOptions = {
	providers: [
		GoogleProvider({
			clientId: process.env.GOOGLE_ID!,
			clientSecret: process.env.GOOGLE_SECRET!,
		}),
		CredentialsProvider({
			name: 'Credentials',
			credentials: {
				email: {
					label: 'email',
					type: 'text',
				}
			},
			async authorize(credentials, _req) {
				try {
					const res = await authAPI.login({
						email: credentials?.email!
					})
					if (res.status == 200) {
						console.log({
							id: "1",
							name: credentials?.email,
							email: credentials?.email,
							accessToken: res.headers["accesstoken"]
						})
						return {
							id: "1",
							name: credentials?.email,
							email: credentials?.email,
							accessToken: res.headers["accesstoken"] as string
						}
					}
					return null
				} catch (error) {
					console.log('error..', error)
					return null
				}
			},
		}),
	],
	callbacks: {
		async jwt({ token, account, user, trigger, session }) {

			if (trigger === 'update') {
				return { ...token, ...session.user }
			}

			if (account && user) {

				const res = await authAPI.login({
					email: user.email!
				});

				const backendToken = res.headers["accesstoken"];

				token.accessToken = backendToken;
				token.email = user.email;
				token.id = user.id;
			}

			return token;
		},
		async session({ session, token }) {
			if (token && session.user) {
				session.user.id = token.id as string;
				session.user.accessToken = token.accessToken as string;
			}
			return session
		}
	},
	secret: process.env.NEXTAUTH_SECRET,
	session: {
		strategy: 'jwt',
	},
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }