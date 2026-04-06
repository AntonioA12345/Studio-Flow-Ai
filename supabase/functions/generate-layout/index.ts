import { corsHeaders } from "../_shared/cors.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const body = await req.json();

  return new Response(
    JSON.stringify({
      status: "accepted",
      message: "Generation pipeline placeholder",
      input: body
    }),
    {
      headers: { ...corsHeaders, "Content-Type": "application/json" }
    }
  );
});
