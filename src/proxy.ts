import type { NextRequest } from "next/server";

export default function proxy(request: NextRequest) {
  const authorization = request.headers.get("Authorization");
  const user = process.env.BASIC_AUTH_USER;
  const pass = process.env.BASIC_AUTH_PASSWORD;
  // Base64 エンコード化
  const expected = Buffer.from(`${user}:${pass}`, "utf8").toString("base64");

  if (!user || !pass || authorization !== `Basic ${expected}`) {
    return new Response("認証が必要です", {
      status: 401,
      headers: { "WWW-Authenticate": `Basic realm="recipe"` },
    });
  }
}
