export type Project = {
  title: string;
  description: string;
  tags: string[];
  website?: string;
  demo?: string;
  source?: string;
  image?: string;       // file in public/projects/
  fit?: "cover" | "contain"; // "contain" for phone screenshots
  period?: string;
};

export const projects: Project[] = [
  {
    title: "MAY: Personal AI Assistant",
    description: "Personal AI assistant powered by Claude Sonnet 4.5. Real-time web search, Google Calendar, Gmail and Tasks integration, persistent memory via Supabase + pgvector, a React Native app with Chat, Dashboard and Memory screens, and voice TTS responses.",
    tags: ["Claude Sonnet", "React Native", "Supabase", "pgvector", "Google APIs", "TTS", "Render"],
    source: "https://github.com/RYTH-07/MAY",
    image: "/projects/may.jpg",
    fit: "contain",
  },
  {
    title: "PitchPulse",
    description: "Where should our cricket team practise today? PitchPulse compares nearby grounds by PM2.5 from the closest air-quality stations across India, and says so plainly when it does not have enough reliable data to decide. Confidence and freshness guardrails, honest ranking, tied-sensor detection, five activity profiles and a 48-hour forecast.",
    tags: ["React", "Vite", "AWS Lambda", "DynamoDB", "Amazon Location", "OpenAQ", "Open-Meteo", "AWS Amplify"],
    website: "https://pitchpulse.amplify.app",
    source: "https://github.com/RYTH-07/PitchPulse",
    demo: "https://youtu.be/8jkZkKo8rpY?si=_lMj-8F_JCzcNqJH",
    image: "/projects/pitchpulse.jpg",
    fit: "contain",
  },
  {
    title: "Track-It",
    description: "Spaced repetition DSA and competitive programming tracker, built exclusively for Amrita Chennai students. Log a problem, rate your confidence, and it schedules the review at the right time (Again 1d, Hard 3d, Good 7d, Master 21d). XP and rank ladder, streaks, weekly goals, 20+ achievements, weak topic detection and a per-topic Master Notebook.",
    tags: ["React", "Vite", "Tailwind CSS", "Supabase", "PostgreSQL", "Vercel"],
    website: "https://track-it-sandy-five.vercel.app",
    source: "https://github.com/RYTH-07/Track-It",
    image: "/projects/track-it.jpg",
  },
];
