"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  retry
}: {
  error: Error & { digest?: string; };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Card className="items-center gap-4 px-4 py-10 text-center ring-border">
      {/* 「!」の印は飾りなので、読み上げソフトには読ませない */}
      <span
        aria-hidden="true"
        className="flex size-12 items-center justify-center rounded-full bg-destructive text-2xl font-bold text-white"
      >
        !
      </span>
      <h2 className="text-xl font-bold">予期せぬエラーが発生しました！</h2>
      <Button onClick={() => retry()} className="h-12 w-full rounded-full px-6 text-base font-bold sm:w-auto">
        もう一度試す
      </Button>
    </Card>
  );
}
