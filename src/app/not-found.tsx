import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function NotFound() {
  return (
    <Card className="items-center gap-3 px-4 py-10 text-center ring-border">
      {/* 「404」は飾りなので、読み上げソフトには読ませない */}
      <p aria-hidden="true" className="text-6xl font-bold text-secondary">404</p>
      <h1 className="text-xl font-bold">ページが見つかりません</h1>
      <p className="text-muted-foreground">お探しのページは存在しないか、削除された可能性があります。</p>
      <Link
        href="/recipes"
        className={cn(buttonVariants(), "mt-3 h-12 w-full rounded-full px-6 text-base font-bold sm:w-auto")}
      >
        一覧へ
      </Link>
    </Card>
  );
}
