import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import GlassCard from '../ui/GlassCard';
import { activitySeries } from '../../utils/github';

export default function ActivityChart({ activity }) {
  const data = activitySeries(activity?.recentEvents || []);

  return (
    <GlassCard className="h-full">
      <div className="mb-4">
        <p className="panel-title">Activity overview</p>
        <p className="text-sm text-slate-700">Recent GitHub event distribution.</p>
      </div>
      <div className="h-[280px] w-full bg-white rounded-lg">
        {data.length ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 16, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="rgba(59, 130, 246, 0.12)" strokeDasharray="4 4" vertical={false} />
              <XAxis dataKey="type" tick={{ fill: '#64748b', fontSize: 12 }} />
              <YAxis tick={{ fill: '#64748b', fontSize: 12 }} allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  background: 'rgba(255, 255, 255, 0.98)',
                  border: '1px solid rgba(59, 130, 246, 0.2)',
                  borderRadius: '16px',
                  color: '#1e293b',
                  padding: '8px 12px',
                }}
              />
              <Bar dataKey="count" fill="#0ea5e9" radius={[12, 12, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full items-center justify-center rounded-lg border border-dashed border-blue-200 bg-blue-50/30 text-sm text-slate-600">
            Activity will appear after GitHub data loads.
          </div>
        )}
      </div>
    </GlassCard>
  );
}
