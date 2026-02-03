import { data } from '../data/chart-data.ts';
import type { DataType } from '../data/types.ts';

const fetchFakeData = async (delay = 500): Promise<DataType[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), delay);
  });
};

export { fetchFakeData };
