import RecipeForm from "@/components/recipes/recipe-form";
import Link from "next/link";

export default function RecipeCreate() {
  return (
    <>
      <h1>レシピ作成</h1>
      <RecipeForm />
      <Link href="/recipes">
        一覧へ
      </Link>
    </>
  );
}
