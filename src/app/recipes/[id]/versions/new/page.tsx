import RecipeVersionForm from "@/components/recipes/recipe-version-form";
import getLatestVersion from "@/lib/get-latest-version";

export default async function CreateRecipeVersion({ params }: PageProps<'/recipes/[id]/versions/new'>) {
  const { id } = await params;
  const { recipe, latestVersion } = await getLatestVersion(id);

  return (
    <>
      <h1>新しいバージョンを作る</h1>
      <p>{recipe.title}</p>
      <RecipeVersionForm latestVersion={latestVersion} />
    </>
  );
}
