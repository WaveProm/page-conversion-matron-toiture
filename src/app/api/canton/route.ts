export const GET = (request: Request): Response =>
  new Response(
    request.headers.get("x-vercel-ip-country-region") === "GE" ? "GE" : "VD",
  );
