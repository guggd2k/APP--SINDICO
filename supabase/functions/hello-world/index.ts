// Follow this setup guide to integrate the Deno language server with your editor:
// https://deno.land/manual/getting_started/setup_your_environment
// This enables autocomplete, go to definition, etc.

// Setup type definitions for built-in Supabase Runtime APIs
import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

console.log("Hello from Functions!");

// This endpoint accepts publishable and secret API keys.
const handler = {
  fetch: withSupabase({ auth: ["publishable", "secret"] }, async (req) => {
    const body: unknown = await req.json();
    if (typeof body !== "object" || body === null || !("name" in body) || typeof body.name !== "string") {
      return Response.json({ error: "A string name is required." }, { status: 400 });
    }

    return Response.json({
      message: `Hello ${body.name}!`,
    });
  }),
};

export default handler;

/* To invoke locally:

  1. Run `supabase start` (see: https://supabase.com/docs/reference/cli/supabase-start)
  2. Make an HTTP request:

  curl -i --location --request POST 'http://127.0.0.1:54321/functions/v1/hello-world' \
    --header 'apiKey: sb_publishable_ACJWlzQHlZjBrEguHvfOxg_3BJgxAaH' \
    --data '{"name":"Functions"}'

*/
