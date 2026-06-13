import React, { useMemo } from 'react';
import ForgeReconciler, {
  Box,
  DynamicTable,
  Heading,
  Inline,
  LineChart,
  Stack,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Text,
  xcss,
} from '@forge/react';

const sprintInfo = {
  name: 'Sprint 24',
  startDate: '2026-06-01',
  endDate: '2026-06-14',
  totalIssues: 42,
};

const burndownData = [
  { day: 'Day 1', ideal: 42, actual: 42 },
  { day: 'Day 2', ideal: 36, actual: 40 },
  { day: 'Day 3', ideal: 30, actual: 35 },
  { day: 'Day 4', ideal: 24, actual: 31 },
  { day: 'Day 5', ideal: 18, actual: 28 },
  { day: 'Day 6', ideal: 12, actual: 22 },
  { day: 'Day 7', ideal: 6, actual: 15 },
  { day: 'Day 8', ideal: 0, actual: 8 },
];

const mockIssues = [
  { key: 'PROJ-108', summary: 'Implement login flow', status: 'Done', priority: 'High' },
  { key: 'PROJ-107', summary: 'Design dashboard layout', status: 'In Progress', priority: 'Medium' },
  { key: 'PROJ-106', summary: 'Fix navigation bug', status: 'To Do', priority: 'Low' },
  { key: 'PROJ-105', summary: 'Add burndown chart', status: 'In Progress', priority: 'High' },
  { key: 'PROJ-104', summary: 'Write API documentation', status: 'To Do', priority: 'Medium' },
  { key: 'PROJ-103', summary: 'Setup CI pipeline', status: 'Done', priority: 'Low' },
  { key: 'PROJ-102', summary: 'Review pull requests', status: 'In Progress', priority: 'Medium' },
  { key: 'PROJ-101', summary: 'Sprint planning meeting', status: 'Done', priority: 'High' },
];

const statCardStyles = xcss({
  padding: 'space.200',
  backgroundColor: 'elevation.surface.raised',
  borderRadius: 'border.radius.200',
  borderWidth: 'border.width',
  borderColor: 'color.border',
  borderStyle: 'solid',
  minWidth: 'size.1000',
});

const formatDate = (value) =>
  new Date(value).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

const issuesTableHead = {
  cells: [
    { key: 'key', content: 'Key', isSortable: true, width: 14 },
    { key: 'summary', content: 'Summary', shouldTruncate: true },
    { key: 'status', content: 'Status' },
    { key: 'priority', content: 'Priority' },
  ],
};

const burndownChartData = burndownData.flatMap(({ day, ideal, actual }) => [
  [day, ideal, 'Ideal'],
  [day, actual, 'Actual'],
]);

const SprintDashboard = () => {
  const issueRows = useMemo(
    () =>
      mockIssues.map((issue) => ({
        key: issue.key,
        cells: [
          { key: 'key', content: issue.key },
          { key: 'summary', content: issue.summary },
          { key: 'status', content: issue.status },
          { key: 'priority', content: issue.priority },
        ],
      })),
    [],
  );

  return (
    <Stack space="space.300">
      <Heading size="large">Sprint Dashboard</Heading>
      <Text>UI Kit version — Overview, Burndown Chart, Issues</Text>

      <Tabs id="sprint-dashboard-tabs">
        <TabList>
          <Tab>Overview</Tab>
          <Tab>Burndown Chart</Tab>
          <Tab>Issues</Tab>
        </TabList>

        <TabPanel>
          <Stack space="space.200">
            <Heading size="medium">Overview</Heading>
            <Inline space="space.200" spread="space-between">
              <Box xcss={statCardStyles}>
                <Stack space="space.050">
                  <Text weight="bold">Sprint name</Text>
                  <Text>{sprintInfo.name}</Text>
                </Stack>
              </Box>
              <Box xcss={statCardStyles}>
                <Stack space="space.050">
                  <Text weight="bold">Start date</Text>
                  <Text>{formatDate(sprintInfo.startDate)}</Text>
                </Stack>
              </Box>
              <Box xcss={statCardStyles}>
                <Stack space="space.050">
                  <Text weight="bold">End date</Text>
                  <Text>{formatDate(sprintInfo.endDate)}</Text>
                </Stack>
              </Box>
              <Box xcss={statCardStyles}>
                <Stack space="space.050">
                  <Text weight="bold">Total issues</Text>
                  <Text>{sprintInfo.totalIssues}</Text>
                </Stack>
              </Box>
            </Inline>
          </Stack>
        </TabPanel>

        <TabPanel>
          <Stack space="space.200">
            <Heading size="medium">Burndown Chart</Heading>
            <LineChart
              title="Ideal vs Actual"
              subtitle="Remaining work over sprint days (mock data)"
              data={burndownChartData}
              xAccessor={0}
              yAccessor={1}
              colorAccessor={2}
              height={360}
            />
          </Stack>
        </TabPanel>

        <TabPanel>
          <Stack space="space.200">
            <Heading size="medium">Issues</Heading>
            <DynamicTable
              caption="Sprint issues"
              head={issuesTableHead}
              rows={issueRows}
              rowsPerPage={10}
              defaultSortKey="key"
              defaultSortOrder="ASC"
            />
          </Stack>
        </TabPanel>
      </Tabs>
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <SprintDashboard />
  </React.StrictMode>,
);
