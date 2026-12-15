'use client';

import { useEffect, useState } from 'react';

import { ScrollArea } from '@/components/ui/scroll-area';
import { useSidebar } from '@/components/ui/sidebar';
import { getClientFullMediaUrl } from '@/lib/appUtils';
import { IProduct, PaginatedResponse } from '@/models';

interface BasePageProps {
  slug: string;
}

export const BasePage = ({ slug }: BasePageProps) => {
  const [data, setData] = useState<PaginatedResponse<IProduct> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const { setOpenMobile } = useSidebar();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const base = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';
        const res = await fetch(`${base}/products/by-category/${slug}/`);
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
        const result: PaginatedResponse<IProduct> = await res.json();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Не удалось загрузить'));
      } finally {
        setLoading(false);
      }
    };
    setOpenMobile(false);
    fetchProducts();
  }, [slug]);

  if (loading) return <div className="p-4 text-gray-500">Загрузка товаров…</div>;
  if (error) return <div className="p-4 text-red-500">Ошибка: {error.message}</div>;

  return (
    <section className="flex min-h-0 w-full flex-1 flex-col px-4 pb-4 sm:px-6 lg:px-8">
      <h2 className="mb-4 shrink-0 text-2xl font-bold tracking-tight text-gray-900">
        {data?.results[0].category_name}
      </h2>

      <ScrollArea className="min-h-0 w-full flex-1 pr-4">
        <div className="w-full">
          <div className="flex w-full flex-wrap gap-4">
            {data?.results?.map((product) => {
              const imageUrl = getClientFullMediaUrl(product.image || '');
              console.log('product', product, 'imageUrl');
              console.log('NEXT_PUBLIC_MEDIA_URL', window.NEXT_PUBLIC_MEDIA_URL);
              return (
                <article
                  key={product.id}
                  className="flex w-full shrink-0 flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:shadow-lg md:w-[240px]"
                >
                  <div className="aspect-square w-full overflow-hidden bg-gray-100">
                    {product.image ? (
                      <img
                        src={imageUrl}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-4xl">🍜</div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col gap-2 p-3">
                    <h3 className="text-base font-semibold text-gray-900">{product.name}</h3>
                    <p className="line-clamp-2 text-sm text-gray-500">{product.description}</p>
                    <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-2">
                      <span className="text-lg font-bold text-gray-900">
                        {Number(product.price).toLocaleString('ru-RU')} ₽
                      </span>
                      <button
                        type="button"
                        className="rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-emerald-700"
                      >
                        В корзину
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </ScrollArea>
    </section>
  );
};
