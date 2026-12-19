import splitIngredient from "@/lib/split-ingredient";
import { describe, expect, test } from "vitest";

describe("材料と分量分けのテスト", () => {
  test("半角の空白が1つの場合、空白で材料と分量が分かれる", () => {
    expect(splitIngredient("じゃがいも 3個")).toEqual({
      name: "じゃがいも",
      amount: "3個",
    });
  });

  test("全角の空白が1つの場合、空白で材料と分量が分かれる", () => {
    expect(splitIngredient("じゃがいも　3個")).toEqual({
      name: "じゃがいも",
      amount: "3個",
    });
  });

  test("空白が2つ以上の場合、最後の空白で材料と分量が分かれる", () => {
    expect(splitIngredient("オリーブ オイル 大さじ1")).toEqual({
      name: "オリーブ オイル",
      amount: "大さじ1",
    });
  });

  test("半角のあとに全角の場合、最後の空白で材料と分量が分かれる", () => {
    expect(splitIngredient("オリーブ オイル　大さじ1")).toEqual({
      name: "オリーブ オイル",
      amount: "大さじ1",
    });
  });

  test("材料名の中の全角の空白が、全角のまま残る", () => {
    expect(splitIngredient("オリーブ　オイル 大さじ1")).toEqual({
      name: "オリーブ　オイル",
      amount: "大さじ1",
    });
  });

  test("空白がない行は、行全体が材料名になる", () => {
    expect(splitIngredient("塩少々")).toEqual({
      name: "塩少々",
      amount: "",
    });
  });

  test("分量だけの場合、行全体が材料名になる", () => {
    expect(splitIngredient("3個")).toEqual({
      name: "3個",
      amount: "",
    });
  });

  // MVP10以降で材料とDBを構造化する予定
  test("分量の中に空白がある場合、最後の空白で分かれ、数字だけが分量になる", () => {
    expect(splitIngredient("砂糖 大さじ 1")).toEqual({
      name: "砂糖 大さじ",
      amount: "1",
    });
  });
});
