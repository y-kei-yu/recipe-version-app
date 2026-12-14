import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import splitIngredient from "@/lib/split-ingredient";
import { Recipe, RecipeVersion } from "@/lib/types";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function RecipeDetail({
  recipe,
  latestVersion
}: {
  recipe: Recipe;
  latestVersion: RecipeVersion;
}) {

  const ingredientLines = latestVersion.ingredients.split("\n");
  const stepLines = latestVersion.steps.split("\n");

  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">{recipe.title}</h1>
        <p className="mt-1 text-muted-foreground">{recipe.description || "記載なし"}</p>
      </div>

      <Card className="gap-0 py-0 ring-border">
        <h2 className="flex items-baseline justify-between bg-secondary px-4 py-2.5 text-lg font-bold">
          材料 <span className="text-sm font-medium text-muted-foreground">{ingredientLines.length}つ</span>
        </h2>
        <ul className="px-4 py-1">
          {ingredientLines.map((ingredient, index) => (
            <li key={index} className="flex justify-between gap-3 border-b border-border py-2.5 text-[17px] last:border-b-0">
              <span>{splitIngredient(ingredient).name}</span>
              <span className="shrink-0 text-right font-bold whitespace-nowrap">{splitIngredient(ingredient).amount}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="mt-4 gap-0 py-0 ring-border">
        <h2 className="flex items-baseline justify-between bg-secondary px-4 py-2.5 text-lg font-bold">
          手順 <span className="text-sm font-medium text-muted-foreground">{stepLines.length}ステップ</span>
        </h2>
        <ol className="px-4 py-1 [counter-reset:step]">
          {stepLines.map((step, index) => (
            <li
              key={index}
              className="flex gap-3 border-b border-border py-3 text-lg leading-relaxed [counter-increment:step] last:border-b-0 before:mt-0.5 before:flex before:size-7 before:shrink-0 before:items-center before:justify-center before:rounded-full before:bg-primary before:text-[15px] before:font-bold before:text-primary-foreground before:content-[counter(step)]"
            >
              {step}
            </li>
          ))}
        </ol>
      </Card>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/recipes"
          className="inline-flex min-h-11 items-center font-bold text-primary underline underline-offset-4"
        >
          一覧へ
        </Link>
        <Link
          href={`/recipes/${recipe.id}/versions/new`}
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-12 rounded-full border-2 border-primary bg-transparent px-5 text-base font-bold text-primary hover:bg-secondary hover:text-primary"
          )}
        >
          新しいバージョンを作る
        </Link>
      </div>
    </>
  );
}
