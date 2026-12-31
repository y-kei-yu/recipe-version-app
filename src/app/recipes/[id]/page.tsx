import RecipeDetail from "@/components/recipes/recipe-detail";
import getLatestVersion from "@/lib/get-latest-version";

export default async function RecipesDetail({ params }: PageProps<'/recipes/[id]'>) {
  const { id } = await params;
  const { recipe, latestVersion } = await getLatestVersion(id);

  return (<RecipeDetail recipe={recipe} latestVersion={latestVersion} />);
}
