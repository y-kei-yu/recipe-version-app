import { RecipeVersion } from "@/lib/types";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

// 見た目だけのクラス（同じものを複数の欄で使うため、ここにまとめる）
const fieldClass = "grid gap-2";
const labelClass = "text-base font-bold";
const controlClass = "bg-card text-base md:text-base";

export default function RecipeVersionForm({
  latestVersion
}: {
  latestVersion: RecipeVersion;
}) {
  return (
    <form className="grid gap-6">
      <div className={fieldClass}>
        <Label htmlFor="ingredients" className={labelClass}>材料</Label>
        <p className="text-sm text-muted-foreground">1行に1つずつ。材料名と分量の間は空白をあけてください</p>
        <Textarea
          id="ingredients"
          defaultValue={latestVersion.ingredients}
          name="ingredients"
          placeholder={"例）\nじゃがいも 3個\n醤油（めんつゆでも可） 大さじ1"}
          className={`min-h-32 px-3 leading-relaxed ${controlClass}`}
        />
      </div>
      <div className={fieldClass}>
        <Label htmlFor="steps" className={labelClass}>手順</Label>
        <p className="text-sm text-muted-foreground">作る順番に、1行に1つずつ</p>
        <Textarea
          id="steps"
          defaultValue={latestVersion.steps}
          name="steps"
          placeholder={"例）\nじゃがいもの皮をむき、一口大に切る\n鍋に油を入れ、玉ねぎを炒める"}
          className={`min-h-40 px-3 leading-relaxed ${controlClass}`}
        />
      </div>
      <div className={fieldClass}>
        <Label htmlFor="changeMemo" className={labelClass}>変更メモ（任意）</Label>
        <p className="text-sm text-muted-foreground">前のバージョンから変えたところを書いてください</p>
        <Textarea
          id="changeMemo"
          name="changeMemo"
          placeholder={"例）はちみつを追加"}
          className={`min-h-40 px-3 leading-relaxed ${controlClass}`}
        />
      </div>
    </form>
  );
}
