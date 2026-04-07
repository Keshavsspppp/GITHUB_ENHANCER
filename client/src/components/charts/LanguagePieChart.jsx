import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import GlassCard from '../ui/GlassCard';
import { languageColors, languageEntries } from '../../utils/github';
import { formatBytes } from '../../utils/formatters';

export default function LanguagePieChart({ languages }) {
  const data = languageEntries(languages);

  return (
    <GlassCard className="h-full">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <p className="panel-title">Language usage</p>
          <p className="text-sm text-slate-700">Top languages inferred from your repositories.</p>
        </div>
        <span className="rounded-full border border-blue-200 bg-blue-50/50 px-3 py-1 text-xs text-slate-700 font-medium">
          {data.length} languages
        </span>
      </div>
      <div className="h-[280px] w-full bg-white rounded-lg">
        {data.length ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
              <Pie 
                data={data} 
                dataKey="value" 
                nameKey="name" 
                cx="50%" 
                cy="50%" 
                innerRadius={60} 
                outerRadius={95} 
                paddingAngle={3}
              >
                {data.map((entry, index) => (
                  <Cell key={`${entry.name}-${index}`} fill={languageColors(index)} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value, name) => [formatBytes(value), name]}
                contentStyle={{
                  background: 'rgba(255, 255, 255, 0.98)',
                  border: '1px solid rgba(59, 130, 246, 0.2)',
                  borderRadius: '16px',
                  color: '#1e293b',
                  padding: '8px 12px',
                }}
              />
              <Legend wrapperStyle={{ paddingTop: '16px' }} />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full items-center justify-center rounded-lg border border-dashed border-blue-200 bg-blue-50/30 text-sm text-slate-600">
            No language data available yet.
          </div>
        )}
      </div>
    </GlassCard>
  );
}
