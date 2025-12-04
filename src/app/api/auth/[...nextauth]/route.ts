import NextAuth, { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { db } from '@/lib/db';
import bcrypt from 'bcryptjs';
import { User } from 'next-auth';

// Define the authentication options in a separate object
export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        username: { label: 'Username', type: 'text', placeholder: 'darry' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials) {
          return null;
        }

        const user = db.prepare('SELECT * FROM users WHERE username = ?').get(credentials.username);
        
        if (!user) {
          console.log('No user found with username:', credentials.username);
          return null;
        }

        const isValid = bcrypt.compareSync(credentials.password, user.password_hash);
        if (!isValid) {
          console.log('Invalid password for user:', credentials.username);
          return null;
        }

        console.log('User authenticated successfully:', user.username);
        return { 
          id: user.id.toString(), 
          name: user.name,
        } as User;
      },
    }),
  ],
  pages: {
    signIn: '/login',
  },
  session: {
    strategy: 'jwt',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        // Extend the session user object
        session.user.id = token.id as string;
      }
      return session;
    },
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
