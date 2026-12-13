export default function splitIngredient(line: string): {
  name: string;
  amount: string;
} {
  
  // スペースを全角から半角にし、材料と分量で分ける
  const halfWidthSpaceLine = line.replace(/\u3000/g, " ");
  const lastSpaceIndex = halfWidthSpaceLine.lastIndexOf(" ");

  if (lastSpaceIndex === -1) {
    return { name: line, amount: "" };
  } else {
    return {
      name: line.slice(0, lastSpaceIndex),
      amount: line.slice(lastSpaceIndex + 1),
    };
  }
}
