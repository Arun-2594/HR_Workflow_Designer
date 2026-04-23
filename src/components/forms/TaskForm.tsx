import type { TaskNodeData } from '../../types';

interface Props {
  data: TaskNodeData;
  onChange: (data: Partial<TaskNodeData>) => void;
}

export default function TaskForm({ data, onChange }: Props) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <label className="form-label">Title</label>
        <input
          className="form-input"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="e.g. Collect Documents"
        />
      </div>

      <div>
        <label className="form-label">Description</label>
        <textarea
          className="form-input"
          style={{ minHeight: 80, resize: 'vertical' }}
          value={data.description || ''}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder="Describe this task..."
        />
      </div>

      <div>
        <label className="form-label">Assignee</label>
        <input
          className="form-input"
          value={data.assignee || ''}
          onChange={(e) => onChange({ assignee: e.target.value })}
          placeholder="e.g. John Doe"
        />
      </div>

      <div>
        <label className="form-label">Due Date</label>
        <input
          className="form-input"
          type="date"
          value={data.dueDate || ''}
          onChange={(e) => onChange({ dueDate: e.target.value })}
        />
      </div>

      <div>
        <label className="form-label">Custom Fields</label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {(data.customFields || []).map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <input
                className="form-input"
                style={{ flex: 1 }}
                value={item.key}
                placeholder="Field name"
                onChange={(e) => {
                  const fields = [...(data.customFields || [])];
                  fields[i] = { ...fields[i], key: e.target.value };
                  onChange({ customFields: fields });
                }}
              />
              <input
                className="form-input"
                style={{ flex: 1 }}
                value={item.value}
                placeholder="Value"
                onChange={(e) => {
                  const fields = [...(data.customFields || [])];
                  fields[i] = { ...fields[i], value: e.target.value };
                  onChange({ customFields: fields });
                }}
              />
              <button
                className="btn btn-danger btn-sm"
                onClick={() => {
                  const fields = (data.customFields || []).filter((_, idx) => idx !== i);
                  onChange({ customFields: fields });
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
              onChange({
                customFields: [...(data.customFields || []), { key: '', value: '' }],
              })
            }
          >
            + Add Field
          </button>
        </div>
      </div>
    </div>
  );
}
