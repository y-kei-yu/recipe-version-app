import RecipeList from "@/components/recipes/recipe-list";
import prisma from "@/lib/prisma";

// 何もしないとビルド時に1回だけDBを読んで一覧が固定されるため、アクセスのたびにDBから取得する
export const dynamic = 'force-dynamic';

export default async function RecipesPage() {
  const recipes = await prisma.recipe.findMany({
    orderBy: {
      updatedAt: 'desc',
    },
  });

  return (
    <div>
      <h1>レシピ一覧</h1>
      <RecipeList recipes={recipes} />
    </div>
  );
}
