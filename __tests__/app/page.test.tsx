import Page from "@/app/page";
import { redirect } from "next/navigation";
import { expect, test, vi } from "vitest";

vi.mock("next/navigation", () => ({
  redirect: vi.fn(),
}));

test("トップページを開いたら、レシピ一覧画面へ移動する", () => {
  Page();
  expect(redirect).toHaveBeenCalledWith("/recipes");

});
