import { CartesianGrid, Legend, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';
import Box from '@mui/material/Box';
import IsLoadingData from '../../shared/components/IsLoadingData';
import { useChartData } from '../../shared/hooks/useChartData';

const ChartsViews = () => {
  const { data, isLoading, error } = useChartData();

  if (isLoading) {
    return <IsLoadingData text={'Loading chart data...'} />;
  }

  if (error) {
    return <div>Error loading chart data.</div>;
  }

  return (
    <Box className="flex flex-col items-center justify-center p-16">
      <LineChart
        style={{ width: '100%', aspectRatio: 1.618, maxWidth: 600 }}
        responsive
        data={data}
        margin={{
          top: 20,
          right: 20,
          bottom: 5,
          left: 0,
        }}
      >
        <CartesianGrid stroke="#aaa" strokeDasharray="5 5" />
        <Line
          type="monotone"
          dataKey="uv"
          stroke="purple"
          strokeWidth={2}
          name="My data series name"
        />
        <XAxis dataKey="name" />
        <YAxis width="auto" label={{ value: 'UV', position: 'insideLeft', angle: -90 }} />
        <Legend align="right" />
        <Tooltip />
        <RechartsDevtools />
      </LineChart>
    </Box>
  );
};

export default ChartsViews;
