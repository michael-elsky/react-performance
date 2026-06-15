import type { CSSProperties } from 'react';
import type { Country } from '../../types';
import { CountryCard } from '../country-card/country-card';

import styles from './country-list.module.css';

export interface RowCustomProps {
  items: Country[];
  selectedYear: number;
  selectedColumns: string[];
}

interface RowProps extends RowCustomProps {
  index: number;
  style: CSSProperties;
}

const Row = ({ index, style, items, selectedYear, selectedColumns }: RowProps) => {
  const country = items[index];

  return (
    <div style={style} className={styles.countryList}>
      <CountryCard
        country={country}
        selectedYear={selectedYear}
        selectedColumns={selectedColumns}
      />
    </div>
  );
};

export default Row;
