// Static map of post slug → MDX body. Add a line here when you add a post.
import type { ComponentType } from "react";
import StakingAndWrapping from "./posts/staking-and-wrapping.mdx";
import ExchangeFuturesTransfers from "./posts/exchange-futures-transfers.mdx";
import TransactionStates from "./posts/transaction-states.mdx";
import DefiPoolCharts from "./posts/defi-pool-charts.mdx";
import TransactionHistoryTable from "./posts/transaction-history-table.mdx";
import DesignSystemUpgrade from "./posts/design-system-upgrade.mdx";
import RealtimeFoodOrdering from "./posts/realtime-food-ordering.mdx";

export const bodies: Record<string, ComponentType> = {
  "staking-and-wrapping": StakingAndWrapping,
  "exchange-futures-transfers": ExchangeFuturesTransfers,
  "transaction-states": TransactionStates,
  "defi-pool-charts": DefiPoolCharts,
  "transaction-history-table": TransactionHistoryTable,
  "design-system-upgrade": DesignSystemUpgrade,
  "realtime-food-ordering": RealtimeFoodOrdering,
};
