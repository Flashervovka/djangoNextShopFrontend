import { Suspense } from 'react';

export default function TopMenuPage({ params }: { params: Promise<{ topMenu: string }> }) {
  return (
    <Suspense fallback={<div>Загрузка категории…</div>}>
      <TopMenuPageContent params={params} />
    </Suspense>
  );
}

async function TopMenuPageContent({ params }: { params: Promise<{ topMenu: string }> }) {
  const { topMenu } = await params;
  return <div>{topMenu}</div>;
}
