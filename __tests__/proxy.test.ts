import proxy from "@/proxy";
import { NextRequest } from "next/server";
import { afterEach, expect, test, vi } from "vitest";

afterEach(() => {
  // テスト間で環境変数が残らないように戻す
  vi.unstubAllEnvs();
});

test("会員証がない", () => {
  vi.stubEnv("BASIC_AUTH_USER", "test");
  vi.stubEnv("BASIC_AUTH_PASSWORD", "pass");
  const request = new NextRequest("http://localhost:3000/recipes");
  const result = proxy(request);
  expect(result?.status).toBe(401);
});

test("会員証が正しい", () => {
  vi.stubEnv("BASIC_AUTH_USER", "test");
  vi.stubEnv("BASIC_AUTH_PASSWORD", "pass");
  // dGVzdDpwYXNz=は以下のコマンド実行
  // node -p 'Buffer.from("test:pass").toString("base64")'
  const request = new NextRequest("http://localhost:3000/recipes", {
    headers: { authorization: `Basic dGVzdDpwYXNz` },
  });
  const result = proxy(request);
  expect(result).toBeUndefined();
});

test("パスワードが違う", () => {
  vi.stubEnv("BASIC_AUTH_USER", "test");
  vi.stubEnv("BASIC_AUTH_PASSWORD", "pass");
  // dGVzdDphYmM=は以下のコマンド実行
  // node -p 'Buffer.from("test:abc").toString("base64")'
  const request = new NextRequest("http://localhost:3000/recipes", {
    headers: { authorization: `Basic dGVzdDphYmM=` },
  });
  const result = proxy(request);
  expect(result?.status).toBe(401);
});

test("BASIC_AUTH_USER が未設定", () => {
  vi.stubEnv("BASIC_AUTH_USER", "");
  vi.stubEnv("BASIC_AUTH_PASSWORD", "pass");
  // OnBhc3M=は以下のコマンド実行
  // node -p 'Buffer.from(":pass").toString("base64")'
  const request = new NextRequest("http://localhost:3000/recipes", {
    headers: { authorization: `Basic OnBhc3M=` },
  });
  const result = proxy(request);
  expect(result?.status).toBe(401);
});

test("BASIC_AUTH_PASSWORD が未設定", () => {
  vi.stubEnv("BASIC_AUTH_USER", "test");
  vi.stubEnv("BASIC_AUTH_PASSWORD", "");
  // dGVzdDo=は以下のコマンド実行
  // node -p 'Buffer.from("test:").toString("base64")'
  const request = new NextRequest("http://localhost:3000/recipes", {
    headers: { authorization: `Basic dGVzdDo=` },
  });
  const result = proxy(request);
  expect(result?.status).toBe(401);
});
