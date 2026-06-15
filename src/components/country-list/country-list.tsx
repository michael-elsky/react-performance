import type { Country } from '../../types';
import { getPopulationForYear, createYearDataMap } from '../../utils/data-transformers';

import { memo, useMemo } from 'react';
import { List } from 'react-window';
import Row, { type RowCustomProps } from './Row';

type CountryListProps = {
  countries: Country[];
  searchQuery: string;
  selectedColumns: string[];
  selectedRegion: string;
  selectedYear: number;
  sortField: 'name' | 'population';
  sortOrder: 'asc' | 'desc';
  onYearChange: (year: number) => void;
};

export const CountryList = memo(
  ({
    countries,
    searchQuery,
    selectedColumns,
    selectedRegion,
    selectedYear,
    sortField,
    sortOrder,
  }: CountryListProps) => {
    const countriesWithPopulation = useMemo(() => {
      return countries.map((country) => ({
        ...country,
        populationForYear: getPopulationForYear(createYearDataMap(country.data), selectedYear) || 0,
      }));
    }, [countries, selectedYear]);

    const filteredCountries = useMemo(() => {
      const countries = countriesWithPopulation;

      return countries.filter((c) => {
        const matchesSearch = c.id.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesRegion = !selectedRegion || c.data.some((d) => d.region === selectedRegion);
        return matchesSearch && matchesRegion;
      });
    }, [countriesWithPopulation, searchQuery, selectedRegion]);

    const sortedCountries = useMemo(() => {
      return [...filteredCountries].sort((a, b) => {
        if (sortField === 'name') {
          return sortOrder === 'asc' ? a.id.localeCompare(b.id) : b.id.localeCompare(a.id);
        } else {
          const popA = a.populationForYear;
          const popB = b.populationForYear;
          return sortOrder === 'asc' ? popA - popB : popB - popA;
        }
      });
    }, [filteredCountries, sortField, sortOrder]);

    return (
      <List<RowCustomProps>
        rowComponent={Row}
        rowCount={sortedCountries.length}
        rowHeight={296}
        style={{ height: '600px' }}
        rowProps={{
          items: sortedCountries,
          selectedYear,
          selectedColumns,
        }}
      />
    );
  }
);
