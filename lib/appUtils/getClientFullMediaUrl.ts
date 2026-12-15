export const getClientFullMediaUrl = (imageUrl: string) => {
  const base = process.env.NEXT_PUBLIC_MEDIA_URL || 'http://localhost:8000';

  return `${base.replace(/\/+$/, '')}/${imageUrl.replace(/^\/+/, '')}`;
};
