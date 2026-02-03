interface IsLoadingDataProps {
  text?: string;
}

const IsLoadingData = ({ text }: IsLoadingDataProps) => {
  return <div>{text || 'Loading data...'}</div>;
};

export default IsLoadingData;
