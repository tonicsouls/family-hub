import { NextResponse } from 'next/server';


// A static list of words with simple and advanced definitions
const wordList = [
  { word: "Ephemeral", simple: "Lasts only a short time.", advanced: "Lasting for a very short time; transient.", example: "The beauty of the cherry blossoms is ephemeral." },
  { word: "Ubiquitous", simple: "Found everywhere.", advanced: "Present, appearing, or found everywhere.", example: "Smartphones have become ubiquitous in modern society." },
  { word: "Serendipity", simple: "Lucky discoveries.", advanced: "The occurrence and development of events by chance in a happy or beneficial way.", example: "Finding an old friend in a new city was pure serendipity." },
  { word: "Mellifluous", simple: "Sweet-sounding voice.", advanced: "Sweet or musical; pleasant to hear.", example: "Her mellifluous voice soothed the crying child." },
  { word: "Benevolent", simple: "Kind and helpful.", advanced: "Well meaning and kindly; serving a charitable rather than a profit-making purpose.", example: "A benevolent donor contributed to the local library." },
  { word: "Cacophony", simple: "A loud, harsh noise.", advanced: "A harsh, discordant mixture of sounds.", example: "A cacophony of car horns blared in the traffic jam." },
  { word: "Ebullient", simple: "Very cheerful and full of energy.", advanced: "Cheerful and full of energy.", example: "The ebullient host greeted every guest with a smile." },
  { word: "Gregarious", simple: "Likes to be with people.", advanced: "(Of a person) fond of company; sociable.", example: "A gregarious person enjoys parties and social gatherings." },
  { word: "Nefarious", simple: "Very wicked or evil.", advanced: "(Typically of an action or activity) wicked or criminal.", example: "The nefarious plot to steal the crown jewels was foiled." },
  { word: "Plethora", simple: "A lot of something.", advanced: "A large or excessive amount of something.", example: "The library had a plethora of books on ancient history." },
  { word: "Quintessential", simple: "A perfect example.", advanced: "Representing the most perfect or typical example of a quality or class.", example: "A white t-shirt and jeans are the quintessential casual outfit." },
  { word: "Reticent", simple: "Doesn't talk much.", advanced: "Not revealing one's thoughts or feelings readily; reserved.", example: "He was reticent about his past." },
  { word: "Sycophant", simple: "Praises someone important to gain favor.", advanced: "A person who acts obsequiously toward someone important in order to gain advantage.", example: "The sycophant flattered the boss constantly." },
  { word: "Tirade", simple: "A long, angry speech.", advanced: "A long, angry speech of criticism or accusation.", example: "The coach launched into a tirade after the team's loss." },
  { word: "Verbose", simple: "Uses too many words.", advanced: "Using or expressed in more words than are needed.", example: "The verbose politician spoke for an hour without making a point." },
  { word: "Wistful", simple: "Sad, wishing for something.", advanced: "Having or showing a feeling of vague or regretful longing.", example: "A wistful smile crossed her face as she remembered her childhood." },
];


export async function GET() {


  try {
    // Select a random word from the list
    const randomWord = wordList[Math.floor(Math.random() * wordList.length)];
    return NextResponse.json(randomWord);
  } catch (error) {
    console.error('Error fetching word of the day:', error);
    return NextResponse.json({ message: 'Internal server error while fetching word' }, { status: 500 });
  }
}