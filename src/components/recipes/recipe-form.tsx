"use client";

import { createRecipe } from "@/app/recipes/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RecipeFormState } from "@/lib/types";
import { useActionState } from "react";

const initialState: RecipeFormState = {
  errors: {},
  values: {
    title: "",
    description: "",
    ingredients: "",
    steps: ""
  }
};

// 見た目だけのクラス（同じものを4か所で使うため、ここにまとめる）
const fieldClass = "grid gap-2";
const labelClass = "text-base font-bold";
const controlClass = "bg-card text-base md:text-base";
const errorListClass = "grid gap-1 text-sm font-bold text-destructive";
const errorItemClass = "flex gap-1.5 before:content-['!'] before:flex before:size-5 before:shrink-0 before:items-center before:justify-center before:rounded-full before:bg-destructive before:text-xs before:text-white";

export default function RecipeForm() {
  const [state, formAction, isPending] = useActionState(createRecipe, initialState);

  return (
    <form action={formAction} className="grid gap-6">
      <div className={fieldClass}>
        <Label htmlFor="title" className={labelClass}>レシピ名</Label>
        <Input id="title" defaultValue={state.values.title} name="title" className={`h-12 px-3 ${controlClass}`} />
        {state.errors.title && (
          <ul className={errorListClass}>
            {/* Zod は、1つの項目のエラーをいつも配列で返すからmapにする*/}
            {state.errors.title.map((message) => (
              <li key={message} className={errorItemClass}>{message}</li>
            ))}
          </ul>
        )}
      </div>
      <div className={fieldClass}>
        <Label htmlFor="description" className={labelClass}>説明</Label>
        <Textarea id="description" defaultValue={state.values.description} name="description" className={`min-h-20 px-3 ${controlClass}`} />
        {state.errors.description && (
          <ul className={errorListClass}>
            {state.errors.description.map((message) => (
              <li key={message} className={errorItemClass}>{message}</li>
            ))}
          </ul>
        )}
      </div>
      <div className={fieldClass}>
        <Label htmlFor="ingredients" className={labelClass}>材料</Label>
        <p className="text-sm text-muted-foreground">1行に1つずつ。材料名と分量の間は空白をあけてください</p>
        <Textarea
          id="ingredients"
          defaultValue={state.values.ingredients}
          name="ingredients"
          placeholder={"例）\nじゃがいも 3個\n醤油（めんつゆでも可） 大さじ1"}
          className={`min-h-32 px-3 leading-relaxed ${controlClass}`}
        />
        {state.errors.ingredients && (
          <ul className={errorListClass}>
            {state.errors.ingredients.map((message) => (
              <li key={message} className={errorItemClass}>{message}</li>
            ))}
          </ul>
        )}
      </div>
      <div className={fieldClass}>
        <Label htmlFor="steps" className={labelClass}>手順</Label>
        <p className="text-sm text-muted-foreground">作る順番に、1行に1つずつ</p>
        <Textarea
          id="steps"
          defaultValue={state.values.steps}
          name="steps"
          placeholder={"例）\nじゃがいもの皮をむき、一口大に切る\n鍋に油を入れ、玉ねぎを炒める"}
          className={`min-h-40 px-3 leading-relaxed ${controlClass}`}
        />
        {state.errors.steps && (
          <ul className={errorListClass}>
            {state.errors.steps.map((message) => (
              <li key={message} className={errorItemClass}>{message}</li>
            ))}
          </ul>
        )}
      </div>

      <Button type="submit" disabled={isPending} className="h-12 w-full rounded-full px-6 text-base font-bold sm:w-auto sm:justify-self-start">作成する</Button>
    </form>
  );
}
