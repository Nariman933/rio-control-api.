export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    const url = new URL(request.url);

    if (url.pathname === "/") {
      return Response.json({
        app: "RIO CONTROL",
        server: "online",
        version: "0.1.0",
        message: "Server is running"
      }, { headers: corsHeaders });
    }

    if (url.pathname === "/api/status") {
      return Response.json({
        server: "online",
        starline_configured: Boolean(
          env.STARLINE_APP_ID &&
          env.STARLINE_APP_SECRET &&
          env.STARLINE_LOGIN &&
          env.STARLINE_PASSWORD
        ),
        integration: "not_connected"
      }, { headers: corsHeaders });
    }

    return Response.json({
      error: "Not found"
    }, {
      status: 404,
      headers: corsHeaders
    });
  }
};
