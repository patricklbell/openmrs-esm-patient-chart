import React from 'react';
import { restBaseUrl } from '@openmrs/esm-framework';

interface TestRowResultProps {
  value?: string | { display: string };
  testType: string;
}

const TestRowResult: React.FC<TestRowResultProps> = ({ value, testType }) => {
  const display = typeof value === 'string' ? value : value?.display;

  if (display?.includes(`${restBaseUrl}/attachment`)) {
    return (
      <a href={display} target="_blank" rel="noopener noreferrer">
        <img src={display} alt={testType} width={200} />
      </a>
    );
  }

  return <>{display || '--'}</>;
};

export default TestRowResult;
