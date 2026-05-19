import type { AllocationSlice } from "../types";
import { Pie, PieChart, Tooltip, ResponsiveContainer, Cell, Legend } from "recharts";

const COLORS = ["#2563eb", "#16a34a", "#dc2626", "#d97706", "#7c3aed", "#db2777", "#0891b2"];

interface AllocationChartProps {
  allocations: AllocationSlice[];
}

export function AllocationChart({ allocations }: AllocationChartProps) {
  if (allocations.length === 0) {
    return <p style={{ color: "#888" }}>No positions to display.</p>;
  }

  const data = allocations.map((slice) => ({
    name: slice.ticker,
    value: parseFloat(slice.value.toFixed(2)),
    percentage: parseFloat(slice.percentage.toFixed(2)),
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label={({ name, value }) => `${name} $${(value as number).toFixed(2)}`}
        >
          {data.map((_, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip formatter={(value) => `$${(value as number).toFixed(2)}`} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}
