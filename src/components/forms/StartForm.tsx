import type { StartNodeData } from '../../types';

interface Props {
  data: StartNodeData;
  onChange: (data: Partial<StartNodeData>) => void;
}

export default function StartForm({ data, onChange }: Props) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <label className="form-label">Title</label>
        <input
          className="form-input"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="e.g. Onboarding Start"
        />
      </div>

      <div>
        <label className="form-label">Start Title</label>
        <input
          className="form-input"
          value={data.startTitle || ''}
          onChange={(e) => onChange({ startTitle: e.target.value })}
          placeholder="Workflow trigger title"
        />
      </div>

      <div>
        <label className="form-label">Metadata (Key-Value)</label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {(data.metadata || []).map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <input
                className="form-input"
                style={{ flex: 1 }}
                value={item.key}
                placeholder="Key"
                onChange={(e) => {
                  const meta = [...(data.metadata || [])];
                  meta[i] = { ...meta[i], key: e.target.value };
                  onChange({ metadata: meta });
                }}
              />
              <input
                className="form-input"
                style={{ flex: 1 }}
                value={item.value}
                placeholder="Value"
                onChange={(e) => {
                  const meta = [...(data.metadata || [])];
                  meta[i] = { ...meta[i], value: e.target.value };
                  onChange({ metadata: meta });
                }}
              />
              <button
                className="btn btn-danger btn-sm"
                onClick={() => {
                  const meta = (data.metadata || []).filter((_, idx) => idx !== i);
                  onChange({ metadata: meta });
                }}
                style={{ flexShrink: 0 }}
              >
                ×
              </button>
            </div>
          ))}
          <button
            className="btn btn-secondary btn-sm"
            onClick={() =>
              onChange({ metadata: [...(data.metadata || []), { key: '', value: '' }] })
            }
          >
            + Add Metadata
          </button>
        </div>
      </div>
    </div>
  );
}
