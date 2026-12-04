// Sends the page the two PUBLIC Supabase settings that Vercel's Supabase integration
// stores as environment variables: the project URL and the anon (public) key.
// The anon key is designed to be public; row-level security in the database protects the data.
// Never return SUPABASE_SERVICE_ROLE_KEY, SUPABASE_JWT_SECRET or any POSTGRES_ value from here.
module.exports = (req, res) => {
  const env = process.env;
  const url = env.SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL || "";
  const anonKey =
    env.SUPABASE_ANON_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    env.SUPABASE_PUBLISHABLE_KEY || env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "";
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({ url, anonKey });
};
