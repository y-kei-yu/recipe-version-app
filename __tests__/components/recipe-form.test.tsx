import { createRecipe } from "@/app/recipes/actions";
import RecipeForm from "@/components/recipes/recipe-form";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import userEvent from "@testing-library/user-event";


afterEach(() => {
  cleanup();
});

vi.mock("@/app/recipes/actions", () => ({
  createRecipe: vi.fn()
}));

const mockData = {
  errors: {
    title: [
      "レシピ名を入力してください"
    ],
    description: [
      "説明は500文字以内で入力してください"
    ],
    ingredients: [
      "材料を入力してください"
    ],
    steps: [
      "手順を入力してください"
    ],
  },
  values: {
    title: "",
    description: "あ".repeat(501),
    ingredients: "",
    steps: "",
  }
};
const titleErrorData = {
  errors: {
    title: [
      "レシピ名を入力してください"
    ]
  },
  values: {
    title: "",
    description: "テスト説明",
    ingredients: "テスト材料",
    steps: "テスト手順",
  }
};



test("バリデーションエラー時、項目ごとにエラーメッセージが表示される", async () => {
  const user = userEvent.setup();
  vi.mocked(createRecipe).mockResolvedValue(mockData);
  render(<RecipeForm />);

  const button = screen.getByRole("button", { name: "作成する" });
  await user.click(button);

  expect(screen.getByText("レシピ名を入力してください")).toBeInTheDocument();
  expect(screen.getByText("説明は500文字以内で入力してください")).toBeInTheDocument();
  expect(screen.getByText("材料を入力してください")).toBeInTheDocument();
  expect(screen.getByText("手順を入力してください")).toBeInTheDocument();
});

test("エラーのとき、入力した値が消えずに残る", async () => {
  const user = userEvent.setup();
  vi.mocked(createRecipe).mockResolvedValue(titleErrorData);
  render(<RecipeForm />);

  const descriptionInput = screen.getByLabelText("説明");
  await user.type(descriptionInput, "テスト説明");
  const ingredientsInput = screen.getByLabelText("材料");
  await user.type(ingredientsInput, "テスト材料");
  const stepsInput = screen.getByLabelText("手順");
  await user.type(stepsInput, "テスト手順");
  const button = screen.getByRole("button", { name: "作成する" });
  await user.click(button);

  expect(descriptionInput).toHaveValue("テスト説明");
  expect(ingredientsInput).toHaveValue("テスト材料");
  expect(stepsInput).toHaveValue("テスト手順");
});

test("エラーのない項目には、エラーメッセージが表示されない", async () => {
  const user = userEvent.setup();
  vi.mocked(createRecipe).mockResolvedValue(titleErrorData);
  render(<RecipeForm />);

  const button = screen.getByRole("button", { name: "作成する" });
  await user.click(button);

  expect(screen.getByText("レシピ名を入力してください")).toBeInTheDocument();
  expect(screen.queryByText("説明は500文字以内で入力してください")).not.toBeInTheDocument();
  expect(screen.queryByText("材料を入力してください")).not.toBeInTheDocument();
  expect(screen.queryByText("手順を入力してください")).not.toBeInTheDocument();
});

test("送信中は作成ボタンが押せない", async () => {
  const user = userEvent.setup();

  // ずっと結果が届かないようにする
  vi.mocked(createRecipe).mockReturnValue(new Promise(() => { }));
  render(<RecipeForm />);

  const button = screen.getByRole("button", { name: "作成する" });
  await user.click(button);

  expect(button).toBeDisabled();
});
