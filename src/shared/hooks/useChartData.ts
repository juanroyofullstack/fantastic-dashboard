import { useQuery } from '@tanstack/react-query';
import { fetchFakeData } from '../api/fakeApi';
import type { DataType } from '../data/types';

const useChartData = () => {
  return useQuery<DataType[]>({
    queryKey: ['chartData'],
    queryFn: () => fetchFakeData(),
  });
};

export { useChartData };
