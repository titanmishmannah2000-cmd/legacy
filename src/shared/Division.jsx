import { createContext, useContext } from 'react';

// Which catalogue ("leather" or "sports") the current page belongs to.
export const DivisionContext = createContext('leather');
export const useDivision = () => useContext(DivisionContext);

export const DIVISIONS = {
  leather: {
    id: 'leather',
    label: 'Leather & Race',
    title: 'Legacy Elite Sports · Leather Race Suits, Jackets & Gloves',
    themeColor: '#C8102E',
  },
  sports: {
    id: 'sports',
    label: 'Sportswear',
    title: 'Legacy Elite Sports · Custom Sportswear & Teamwear',
    themeColor: '#0E2A54',
  },
};

export const otherDivision = (div) => (div === 'sports' ? 'leather' : 'sports');
