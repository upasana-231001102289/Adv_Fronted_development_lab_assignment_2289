
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  LineChart,
  Line
} from "recharts";

const COLORS = [
  "#20C997",
  "#4D96FF",
  "#FFB84D",
  "#FF6B81",
  "#A78BFA",
  "#36B9CC"
];

function Charts({
  categoryData,
  barData,
  dailyData,
  formatCurrency,
  monthName
}) {
  const tooltipStyle = {
    background: "#172438",
    border: "1px solid #334155",
    borderRadius: "10px",
    color: "#FFFFFF"
  };

  return (
    <section id="analytics">

      {/* PIE CHART */}

      <div className="charts-grid">

        <div className="dashboard-card">
          <div className="section-heading">
            <div>
              <h3>Expense Categories</h3>
              <p>Spending distribution</p>
            </div>
          </div>

          <div className="chart-container">

            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>

                  <Pie
                    data={categoryData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={100}
                    paddingAngle={4}
                  >
                    {categoryData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip
                    formatter={(value) => formatCurrency(value)}
                    contentStyle={tooltipStyle}
                  />

                  <Legend />

                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="empty-chart">
                No expense data available
              </div>
            )}

          </div>
        </div>

        {/* BAR CHART */}

        <div className="dashboard-card">

          <div className="section-heading">
            <div>
              <h3>Income vs Expenses</h3>
              <p>Monthly financial comparison</p>
            </div>
          </div>

          <div className="chart-container">

            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} barGap={18}>

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#28384D"
                  vertical={false}
                />

                <XAxis
                  dataKey="name"
                  stroke="#94A3B8"
                  tick={{ fontSize: 11 }}
                />

                <YAxis
                  stroke="#94A3B8"
                  tick={{ fontSize: 11 }}
                />

                <Tooltip
                  formatter={(value) => formatCurrency(value)}
                  contentStyle={tooltipStyle}
                />

                <Legend />

                <Bar
                  dataKey="Income"
                  fill="#20C997"
                  radius={[6, 6, 0, 0]}
                />

                <Bar
                  dataKey="Expenses"
                  fill="#FF6B81"
                  radius={[6, 6, 0, 0]}
                />

              </BarChart>
            </ResponsiveContainer>

          </div>
        </div>

      </div>

      {/* LINE CHART */}

      <div className="dashboard-card trend-card">

        <div className="section-heading">
          <div>
            <h3>Daily Expense Trend</h3>
            <p>Daily spending during {monthName}</p>
          </div>
        </div>

        <div className="trend-chart">

          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dailyData}>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#28384D"
              />

              <XAxis
                dataKey="day"
                stroke="#94A3B8"
                tick={{ fontSize: 10 }}
                interval={4}
              />

              <YAxis
                stroke="#94A3B8"
                tick={{ fontSize: 11 }}
              />

              <Tooltip
                formatter={(value) => formatCurrency(value)}
                contentStyle={tooltipStyle}
              />

              <Line
                type="monotone"
                dataKey="expense"
                name="Daily Expense"
                stroke="#20C997"
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 6 }}
              />

            </LineChart>
          </ResponsiveContainer>

        </div>

      </div>

    </section>
  );
}

export default Charts;
