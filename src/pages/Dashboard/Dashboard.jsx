import { Grid, GridItem, Stack } from "@chakra-ui/react";
import DashboardLayout from "../../components/DashboardLayout";
import MetricCards from "./components/MetricCards";
import PriceChart from "./components/PriceChart";
import PortfolioCard from "./components/PortfolioCard";
import VolumeChart from "./components/VolumeChart";
import Transactions from "./components/Transactions";

const Dashboard = () => (
  <DashboardLayout title="Dashboard">
    <Stack spacing={5} pb={6}>
      {/* Row 1 — 4 metric cards */}
      <MetricCards />

      {/* Row 2 — price chart + portfolio gauge */}
      <Grid templateColumns={{ base: "1fr", xl: "7fr 5fr" }} gap={5}>
        <GridItem><PriceChart /></GridItem>
        <GridItem><PortfolioCard /></GridItem>
      </Grid>

      {/* Row 3 — volume chart */}
      <VolumeChart />

      {/* Row 4 — transactions */}
      <Transactions />
    </Stack>
  </DashboardLayout>
);

export default Dashboard;
