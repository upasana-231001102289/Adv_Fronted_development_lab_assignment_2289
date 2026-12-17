
import React, { useMemo, useState } from "react";

import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Chip,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
} from "@mui/material";

import {
  Dashboard,
  ShoppingCart,
  People,
  Inventory,
  TrendingUp,
  AttachMoney,
  Assessment,
  CalendarMonth,
  FilterList,
  Refresh,
  Menu as MenuIcon,
} from "@mui/icons-material";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import { orders } from "./data";

const drawerWidth = 240;

const statusColors = {
  Completed: "#16A34A",
  Processing: "#3B82F6",
  Pending: "#F59E0B",
  Cancelled: "#EF4444",
};

function App() {
  const [startDate, setStartDate] = useState("2026-12-01");
  const [endDate, setEndDate] = useState("2026-12-16");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [mobileOpen, setMobileOpen] = useState(false);

  // Filter orders
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const dateMatch =
        order.date >= startDate &&
        order.date <= endDate;

      const categoryMatch =
        category === "All" ||
        order.category === category;

      const statusMatch =
        status === "All" ||
        order.status === status;

      return dateMatch && categoryMatch && statusMatch;
    });
  }, [startDate, endDate, category, status]);

  // Calculate dashboard statistics
  const totalRevenue = filteredOrders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.amount, 0);

  const totalSales = filteredOrders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.sales, 0);

  const totalOrders = filteredOrders.length;

  const totalCustomers = new Set(
    filteredOrders.map((o) => o.customer)
  ).size;

  // Revenue and sales trend
  const trendData = useMemo(() => {
    const grouped = {};

    filteredOrders
      .filter((o) => o.status !== "Cancelled")
      .forEach((order) => {
        if (!grouped[order.date]) {
          grouped[order.date] = {
            date: order.date.slice(5),
            revenue: 0,
            sales: 0,
          };
        }

        grouped[order.date].revenue += order.amount;
        grouped[order.date].sales += order.sales;
      });

    return Object.keys(grouped)
      .sort()
      .map((key) => grouped[key]);
  }, [filteredOrders]);

  // Order status chart
  const statusData = [
    "Completed",
    "Processing",
    "Pending",
    "Cancelled",
  ].map((name) => ({
    name,
    value: filteredOrders.filter(
      (order) => order.status === name
    ).length,
  }));

  const categories = [
    "All",
    "Electronics",
    "Fashion",
    "Beauty",
  ];

  const statuses = [
    "All",
    "Completed",
    "Processing",
    "Pending",
    "Cancelled",
  ];

  // Reset filters
  const resetFilters = () => {
    setStartDate("2026-12-01");
    setEndDate("2026-12-16");
    setCategory("All");
    setStatus("All");
  };

  // Summary card component
  const StatCard = ({
    title,
    value,
    icon,
    color,
    subtitle,
  }) => (
    <Card className="stat-card">
      <CardContent>
        <Box className="stat-header">
          <Box>
            <Typography className="stat-title">
              {title}
            </Typography>

            <Typography className="stat-value">
              {value}
            </Typography>

            <Typography className="stat-subtitle">
              {subtitle}
            </Typography>
          </Box>

          <Avatar
            sx={{
              bgcolor: color + "20",
              color: color,
              width: 52,
              height: 52,
            }}
          >
            {icon}
          </Avatar>
        </Box>
      </CardContent>
    </Card>
  );

  // Sidebar content
  const drawerContent = (
    <Box className="sidebar-content">
      <Typography className="brand">
        <Assessment sx={{ mr: 1 }} />
        OrderFlow
      </Typography>

      <Typography className="menu-label">
        MAIN MENU
      </Typography>

      <List>
        {[
          {
            name: "Dashboard",
            icon: <Dashboard />,
          },
          {
            name: "Orders",
            icon: <ShoppingCart />,
          },
          {
            name: "Customers",
            icon: <People />,
          },
          {
            name: "Products",
            icon: <Inventory />,
          },
          {
            name: "Analytics",
            icon: <TrendingUp />,
          },
        ].map((item) => (
          <ListItem key={item.name} disablePadding>
            <ListItemButton
              className={
                item.name === "Dashboard"
                  ? "active-menu"
                  : "menu-item"
              }
              onClick={() => {
                if (item.name === "Dashboard") {
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  });
                } else {
                  alert(
                    item.name +
                    " section is not included in this assignment."
                  );
                }
                setMobileOpen(false);
              }}
            >
              <ListItemIcon>
                {item.icon}
              </ListItemIcon>

              <ListItemText primary={item.name} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Divider sx={{ my: 2 }} />

      <Box className="sidebar-bottom">
        <Avatar sx={{ bgcolor: "#64748b" }}>
          A
        </Avatar>

        <Box>
          <Typography fontWeight={600}>
            Admin User
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Administrator
          </Typography>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box className="app-container">

      {/* Sidebar */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
          },
        }}
      >
        {drawerContent}
      </Drawer>

      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Main Content */}
      <Box component="main" className="main-content">

        {/* Header */}
        <Box className="top-header">
          <Box display="flex" alignItems="center" gap={1}>
            <Button
              className="mobile-menu"
              onClick={() => setMobileOpen(true)}
            >
              <MenuIcon />
            </Button>

            <Box>
              <Typography variant="h5" fontWeight={700}>
                Dashboard
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Welcome back! Here's your order analytics.
              </Typography>
            </Box>
          </Box>

          <Box className="header-right">
            <Avatar sx={{ bgcolor: "#dbeafe", color: "#2563eb" }}>
              A
            </Avatar>

            <Box>
              <Typography fontWeight={600}>
                Admin
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Administrator
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Statistics */}
        <Grid container spacing={2.5} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} lg={3}>
            <StatCard
              title="Total Revenue"
              value={`₹${totalRevenue.toLocaleString("en-IN")}`}
              subtitle="Excluding cancelled orders"
              icon={<AttachMoney />}
              color="#16A34A"
            />
          </Grid>

          <Grid item xs={12} sm={6} lg={3}>
            <StatCard
              title="Total Sales"
              value={totalSales}
              subtitle="Units sold"
              icon={<TrendingUp />}
              color="#2563EB"
            />
          </Grid>

          <Grid item xs={12} sm={6} lg={3}>
            <StatCard
              title="Total Orders"
              value={totalOrders}
              subtitle="Orders in selected period"
              icon={<ShoppingCart />}
              color="#D97706"
            />
          </Grid>

          <Grid item xs={12} sm={6} lg={3}>
            <StatCard
              title="Total Customers"
              value={totalCustomers}
              subtitle="Unique customers"
              icon={<People />}
              color="#9333EA"
            />
          </Grid>
        </Grid>

        {/* Filters */}
        <Card className="filter-card">
          <CardContent>
            <Box className="filter-heading">
              <Box display="flex" alignItems="center" gap={1}>
                <FilterList color="primary" />
                <Typography fontWeight={700}>
                  Filter Orders
                </Typography>
              </Box>

              <Button
                startIcon={<Refresh />}
                onClick={resetFilters}
                size="small"
              >
                Reset Filters
              </Button>
            </Box>

            <Grid container spacing={2} sx={{ mt: 1 }}>

              <Grid item xs={12} sm={6} md={3}>
                <Typography className="filter-label">
                  Start Date
                </Typography>

                <input
                  type="date"
                  className="date-input"
                  value={startDate}
                  max={endDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Typography className="filter-label">
                  End Date
                </Typography>

                <input
                  type="date"
                  className="date-input"
                  value={endDate}
                  min={startDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <FormControl fullWidth size="small">
                  <InputLabel>Category</InputLabel>

                  <Select
                    value={category}
                    label="Category"
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    {categories.map((cat) => (
                      <MenuItem key={cat} value={cat}>
                        {cat}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <FormControl fullWidth size="small">
                  <InputLabel>Status</InputLabel>

                  <Select
                    value={status}
                    label="Status"
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    {statuses.map((s) => (
                      <MenuItem key={s} value={s}>
                        {s}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

            </Grid>
          </CardContent>
        </Card>

        {/* Charts */}
        <Grid container spacing={2.5} sx={{ mt: 0.5, mb: 3 }}>

          {/* Line Chart */}
          <Grid item xs={12} lg={8}>
            <Card className="chart-card">
              <CardContent>
                <Typography variant="h6" fontWeight={700}>
                  Revenue & Sales Trend
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  Daily revenue and sales performance
                </Typography>

                <Box className="chart-container">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trendData}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                      />

                      <XAxis
                        dataKey="date"
                        tick={{ fontSize: 12 }}
                      />

                      <YAxis
                        yAxisId="left"
                        tick={{ fontSize: 12 }}
                      />

                      <YAxis
                        yAxisId="right"
                        orientation="right"
                        tick={{ fontSize: 12 }}
                      />

                      <Tooltip
                        formatter={(value, name) => [
                          name === "Revenue"
                            ? `₹${value.toLocaleString("en-IN")}`
                            : value,
                          name,
                        ]}
                      />

                      <Legend />

                      <Line
                        yAxisId="left"
                        type="monotone"
                        dataKey="revenue"
                        name="Revenue"
                        stroke="#2563EB"
                        strokeWidth={3}
                        dot={{ r: 4 }}
                        activeDot={{ r: 7 }}
                      />

                      <Line
                        yAxisId="right"
                        type="monotone"
                        dataKey="sales"
                        name="Sales"
                        stroke="#16A34A"
                        strokeWidth={3}
                        dot={{ r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Pie Chart */}
          <Grid item xs={12} lg={4}>
            <Card className="chart-card">
              <CardContent>
                <Typography variant="h6" fontWeight={700}>
                  Order Status
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  Distribution of orders
                </Typography>

                <Box className="pie-chart-container">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={statusData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="45%"
                        outerRadius={90}
                        innerRadius={48}
                        paddingAngle={4}
                      >
                        {statusData.map((entry) => (
                          <Cell
                            key={entry.name}
                            fill={statusColors[entry.name]}
                          />
                        ))}
                      </Pie>

                      <Tooltip />

                      <Legend
                        verticalAlign="bottom"
                        height={45}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </Box>

                <Box className="status-list">
                  {statusData.map((item) => (
                    <Box className="status-item" key={item.name}>
                      <Box display="flex" alignItems="center" gap={1}>
                        <Box
                          className="status-dot"
                          sx={{
                            backgroundColor: statusColors[item.name],
                          }}
                        />

                        <Typography variant="body2">
                          {item.name}
                        </Typography>
                      </Box>

                      <Typography fontWeight={700}>
                        {item.value}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Recent Orders */}
        <Card className="table-card">
          <CardContent>
            <Box className="table-heading">
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  Recent Orders
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  Overview of your latest orders
                </Typography>
              </Box>

              <Chip
                label={`${filteredOrders.length} Orders`}
                color="primary"
                variant="outlined"
              />
            </Box>

            <TableContainer component={Paper} elevation={0}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Order ID</TableCell>
                    <TableCell>Customer</TableCell>
                    <TableCell>Product</TableCell>
                    <TableCell>Category</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell>Amount</TableCell>
                    <TableCell>Status</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {filteredOrders.length > 0 ? (
                    [...filteredOrders].reverse().map((order) => (
                      <TableRow key={order.id} hover>
                        <TableCell>
                          <Typography fontWeight={600} color="primary">
                            {order.id}
                          </Typography>
                        </TableCell>

                        <TableCell>
                          <Typography fontWeight={600}>
                            {order.customer}
                          </Typography>

                          <Typography
                            variant="caption"
                            color="text.secondary"
                          >
                            {order.email}
                          </Typography>
                        </TableCell>

                        <TableCell>{order.product}</TableCell>

                        <TableCell>{order.category}</TableCell>

                        <TableCell>{order.date}</TableCell>

                        <TableCell>
                          ₹{order.amount.toLocaleString("en-IN")}
                        </TableCell>

                        <TableCell>
                          <Chip
                            label={order.status}
                            size="small"
                            sx={{
                              backgroundColor:
                                statusColors[order.status] + "20",
                              color: statusColors[order.status],
                              fontWeight: 600,
                            }}
                          />
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={7} align="center">
                        <Typography color="text.secondary" py={4}>
                          No orders found for the selected filters.
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>

          </CardContent>
        </Card>

        {/* Footer */}
        <Typography className="footer">
          © 2026 OrderFlow. All Rights Reserved.
        </Typography>

      </Box>
    </Box>
  );
}

export default App;
