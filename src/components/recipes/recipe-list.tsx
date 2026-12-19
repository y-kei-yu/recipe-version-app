import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Recipe } from "@/lib/types";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function RecipeList({
  recipes
}: {
  recipes: Recipe[];
}) {
  return (
    <>
      <Link
        href="/recipes/new"
        className={cn(
          buttonVariants(),
          "mb-6 h-12 w-full rounded-full px-6 text-base font-bold sm:w-auto"
        )}
      >
        新規作成
      </Link>
      {recipes.length === 0 ? (
        <p className="rounded-xl border border-dashed border-input px-4 py-10 text-center text-muted-foreground">
          まだレシピがありません。新規作成から追加しましょう
        </p>
      ) : (
        <ul className="grid gap-3">
          {recipes.map((recipe) => (
            <li key={recipe.id}>
              <Card className="relative gap-1 px-4 ring-border transition-colors hover:bg-secondary/40">
                <h2 className="text-lg font-bold">
                  <Link
                    href={`/recipes/${recipe.id}`}
                    className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-xl focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
                  >
                    {recipe.title}
                  </Link>
                </h2>
                <p className="text-muted-foreground">{recipe.description || "記載なし"}</p>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                  <p className="rounded-full bg-secondary px-2.5 py-0.5 font-bold text-secondary-foreground">最新バージョン: {recipe.latestVersionNumber}</p>
                  <p>更新日: {recipe.updatedAt.toLocaleDateString('ja-JP', {
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit',
                    timeZone: "Asia/Tokyo"
                  }).replaceAll('/', '-')}</p>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
