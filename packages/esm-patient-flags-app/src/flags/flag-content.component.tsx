import { useConfig } from '@openmrs/esm-framework';
import { type Config } from '../config-schema';
import React, { useMemo } from 'react';
import styles from './flags.scss';
import { type FlagFetchResponse } from './hooks/usePatientFlags';
import { useObs } from './hooks/useObs';

interface FlagContentProps {
  flag?: FlagFetchResponse;
  patientUuid: string;
}

const FlagContent: React.FC<FlagContentProps> = ({ flag, patientUuid }) => {
  const { dataFlags } = useConfig<Config>();
  const dataFlag = useMemo(() => {
    return dataFlags.find((df) => df.flagUuid === flag?.flag?.uuid);
  }, [dataFlags, flag?.flag?.uuid]);

  const { data } = useObs({ patient: patientUuid, concept: dataFlag?.conceptUuid }, Boolean(dataFlag));

  if (data?.[0]?.display) {
    return <>{data?.[0]?.display}</>;
  }

  return <>{flag.flag.display}</>;
};

export default FlagContent;
