import RecipeForm from "@/components/recipes/recipe-form";
import Link from "next/link";

export default function RecipeCreate() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">レシピ作成</h1>
      <RecipeForm />
      <div className="mt-8">
        <Link href="/recipes" className="inline-flex min-h-11 items-center font-bold text-primary underline underline-offset-4">
          一覧へ
        </Link>
      </div>
    </>
  );
}
