export interface SubstringCase {
  readonly id: string;
  readonly description: string;
  readonly input: string;
  readonly expectedLength: number;
}

/**
 * Data-driven test scenarios mapped to agrichain_test_cases.md
 */
export const SUBSTRING_TEST_DATA: readonly SubstringCase[] = [
  {
    id: 'TC_AUTO_01',
    description: 'Standard string with repeating characters',
    input: 'abcabcbb',
    expectedLength: 3,
  },
  {
    id: 'TC_AUTO_02',
    description: 'String with all identical characters',
    input: 'bbbbb',
    expectedLength: 1,
  },
  {
    id: 'TC_AUTO_03',
    description: 'String with all unique characters',
    input: 'agrichn',
    expectedLength: 7,
  },
  {
    id: 'TC_AUTO_04',
    description: 'Overlapping window duplicate characters',
    input: 'pwwkew',
    expectedLength: 3,
  },
  {
    id: 'TC_AUTO_06',
    description: 'Mixed-case characters (case-sensitive)',
    input: 'aAbBcC',
    expectedLength: 6,
  },
  {
    id: 'TC_AUTO_07',
    description: 'Numeric string',
    input: '12312345',
    expectedLength: 5,
  },
];
