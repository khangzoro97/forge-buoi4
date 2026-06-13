import Resolver from '@forge/resolver';

const resolver = new Resolver();

resolver.define('getSprintInfo', () => ({
  name: 'Sprint 24',
  startDate: '2026-06-01',
  endDate: '2026-06-14',
  totalIssues: 42,
}));

export const handler = resolver.getDefinitions();
