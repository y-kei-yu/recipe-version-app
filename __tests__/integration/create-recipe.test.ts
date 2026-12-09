import { createRecipe } from "@/app/recipes/actions";
import prisma from "@/lib/prisma";
import { RecipeFormState } from "@/lib/types";
import { beforeEach, expect, test } from "vitest";

beforeEach(async () => {
  await prisma.recipe.deleteMany();
});

// createRecipe の1つ目の引数（中では使わないので最初の状態を渡す）
const initialState: RecipeFormState = {
  errors: {},
  values: { title: "", description: "", ingredients: "", steps: "" },
};

test("正常な入力で、Recipe と RecipeVersion v1 が保存され、latestVersionNumber が 1 になる", async () => {
  const formData = new FormData();
  formData.append("title", "テスト");
  formData.append("description", "テスト説明");
  formData.append("ingredients", "じゃがいも\n玉ねぎ\n卵\nオリーブオイル");
  formData.append(
    "steps",
    "じゃがいもの皮を剥く\n玉ねぎを1cm間隔で切る\n卵を溶く",
  );
  const result = createRecipe(initialState, formData);
  await expect(result).rejects.toThrow("NEXT_REDIRECT");

  const recipeResult = await prisma.recipe.findMany();
  const recipeVersionResult = await prisma.recipeVersion.findMany();

  expect(recipeResult).toHaveLength(1);
  expect(recipeVersionResult).toHaveLength(1);

  expect(recipeResult[0].title).toBe("テスト");
  expect(recipeResult[0].description).toBe("テスト説明");
  expect(recipeVersionResult[0].ingredients).toBe(
    "じゃがいも\n玉ねぎ\n卵\nオリーブオイル",
  );
  expect(recipeVersionResult[0].steps).toBe(
    "じゃがいもの皮を剥く\n玉ねぎを1cm間隔で切る\n卵を溶く",
  );
  expect(recipeVersionResult[0].versionNumber).toBe(1);
  expect(recipeVersionResult[0].recipeId).toBe(recipeResult[0].id);
  expect(recipeResult[0].latestVersionNumber).toBe(1);
});

test("不正な入力をServer Actionに直接渡しても保存されない", async () => {
  const formData = new FormData();
  formData.append("title", "");
  formData.append("description", "テスト説明");
  formData.append("ingredients", "じゃがいも\n玉ねぎ\n卵\nオリーブオイル");
  formData.append(
    "steps",
    "じゃがいもの皮を剥く\n玉ねぎを1cm間隔で切る\n卵を溶く",
  );
  const result = await createRecipe(initialState, formData);

  const recipeResult = await prisma.recipe.findMany();
  const recipeVersionResult = await prisma.recipeVersion.findMany();

  expect(result.errors.title).toContain("レシピ名を入力してください");
  expect(recipeResult).toHaveLength(0);
  expect(recipeVersionResult).toHaveLength(0);
});

test("RecipeVersionの作成に失敗した場合、Recipeも保存されない（ロールバック）", async () => {
  const formData = new FormData();
  formData.append("title", "テスト");
  formData.append("description", "テスト説明");
  formData.append("ingredients", "\u0000");
  formData.append(
    "steps",
    "じゃがいもの皮を剥く\n玉ねぎを1cm間隔で切る\n卵を溶く",
  );
  const result = createRecipe(initialState, formData);
  await expect(result).rejects.toThrow();

  const recipeResult = await prisma.recipe.findMany();
  const recipeVersionResult = await prisma.recipeVersion.findMany();

  expect(recipeResult).toHaveLength(0);
  expect(recipeVersionResult).toHaveLength(0);
});
