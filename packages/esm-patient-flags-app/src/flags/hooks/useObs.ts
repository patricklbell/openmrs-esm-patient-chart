import type { Location, OpenmrsResource, OpenmrsResourceStrict, Person } from '@openmrs/esm-framework';
import { restBaseUrl, useOpenmrsFetchAll } from '@openmrs/esm-framework';

interface ObsSearchCriteria {
  patient: string;
  concept: string;
}

export interface Observation extends OpenmrsResourceStrict {
  concept: OpenmrsResource;
  person: Person;
  obsDatetime: string;
  accessionNumber: string;
  obsGroup: Observation;
  value: number | string | boolean | OpenmrsResource;
  valueCodedName: OpenmrsResource; // ConceptName
  groupMembers: Array<Observation>;
  comment: string;
  location: Location;
  voided: boolean;
}

export function useObs(criteria?: ObsSearchCriteria, fetch: boolean = true, representation = 'default') {
  const params = new URLSearchParams({
    ...criteria,
    v: representation,
  });

  const apiUrl = `${restBaseUrl}/obs?${params}`;
  return useOpenmrsFetchAll<Observation>(fetch ? apiUrl : null);
}
