import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../auth/[...nextauth]/route';

// A static list of kid-friendly jokes
const jokes = [
  { setup: "Why don't scientists trust atoms?", punchline: "Because they make up everything!" },
  { setup: "What do you call a fake noodle?", punchline: "An impasta!" },
  { setup: "Why did the scarecrow win an award?", punchline: "Because he was outstanding in his field!" },
  { setup: "What do you call a fish with no eyes?", punchline: "Fsh!" },
  { setup: "How do you organize a space party?", punchline: "You planet!" },
  { setup: "What do you call cheese that isn't yours?", punchline: "Nacho cheese!" },
  { setup: "Why did the student eat his homework?", punchline: "Because the teacher said it was a piece of cake!" },
  { setup: "What has an eye, but cannot see?", punchline: "A needle!" },
  { setup: "What do you call a sad strawberry?", punchline: "A blueberry!" },
  { setup: "Why can't a bicycle stand on its own?", punchline: "Because it's two tired!" },
];

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    // Select a random joke from the list
    const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
    return NextResponse.json(randomJoke);
  } catch (error) {
    console.error('Error fetching random joke:', error);
    return NextResponse.json({ message: 'Internal server error while fetching joke' }, { status: 500 });
  }
}
