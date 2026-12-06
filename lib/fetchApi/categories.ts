import { get } from '@/lib/fetchApi/utils';
import { ICategory } from '@/models';

export const getCategories = () => get<ICategory[]>('/categories/');
