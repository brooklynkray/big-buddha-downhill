// Online leaderboard (Supabase). Both values are public by design: the key only lets a browser call the two
// leaderboard functions, which check every score on the server (supabase/migrations). Empty url = leaderboard off.
export const LEADERBOARD = {
  url: '',
  key: '',
};
