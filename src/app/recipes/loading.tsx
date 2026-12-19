export default function Loading() {
  return (
    <div className="flex items-center justify-center gap-3 py-16 text-muted-foreground">
      {/* 回る丸は飾りなので、読み上げソフトには読ませない */}
      <span
        aria-hidden="true"
        className="size-6 animate-spin rounded-full border-3 border-secondary border-t-primary"
      />
      <p className="text-base font-bold">読み込み中...</p>
    </div>
  );
}
