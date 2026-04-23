import type { EndNodeData } from '../../types';

interface Props {
  data: EndNodeData;
  onChange: (data: Partial<EndNodeData>) => void;
}

export default function EndForm({ data, onChange }: Props) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <label className="form-label">Title</label>
        <input
          className="form-input"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="e.g. Workflow Complete"
        />
      </div>

      <div>
        <label className="form-label">End Message</label>
        <input
          className="form-input"
          value={data.endMessage || ''}
          onChange={(e) => onChange({ endMessage: e.target.value })}
          placeholder="e.g. Onboarding complete!"
        />
      </div>

      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <label className="form-label" style={{ marginBottom: 0 }}>
            Show Summary
          </label>
          <div
            className={`toggle-switch ${data.showSummary ? 'active' : ''}`}
            onClick={() => onChange({ showSummary: !data.showSummary })}
          />
        </div>
        <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 6 }}>
          Display a summary of all completed steps when workflow ends.
        </div>
      </div>
    </div>
  );
}
