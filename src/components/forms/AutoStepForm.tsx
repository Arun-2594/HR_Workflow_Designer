import { useEffect } from 'react';
import type { AutomatedStepNodeData } from '../../types';
import { useNodeForm } from '../../hooks/useNodeForm';

interface Props {
  data: AutomatedStepNodeData;
  onChange: (data: Partial<AutomatedStepNodeData>) => void;
}

export default function AutoStepForm({ data, onChange }: Props) {
  const { automations, isLoading } = useNodeForm();

  const selectedAutomation = automations.find((a) => a.id === data.actionId);

  // When action changes, reset params
  useEffect(() => {
    if (selectedAutomation) {
      const newParams: Record<string, string> = {};
      selectedAutomation.params.forEach((p) => {
        newParams[p] = data.actionParams?.[p] || '';
      });
      // Only update if params changed
      const currentKeys = Object.keys(data.actionParams || {}).sort().join(',');
      const newKeys = Object.keys(newParams).sort().join(',');
      if (currentKeys !== newKeys) {
        onChange({ actionParams: newParams });
      }
    }
  }, [data.actionId]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <label className="form-label">Title</label>
        <input
          className="form-input"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="e.g. Send Welcome Email"
        />
      </div>

      <div>
        <label className="form-label">Action</label>
        {isLoading ? (
          <div
            style={{
              padding: '8px 12px',
              fontSize: 13,
              color: 'var(--color-text-muted)',
            }}
          >
            Loading automations...
          </div>
        ) : (
          <select
            className="form-select"
            value={data.actionId || ''}
            onChange={(e) => onChange({ actionId: e.target.value })}
          >
            <option value="">Select an action...</option>
            {automations.map((a) => (
              <option key={a.id} value={a.id}>
                {a.label}
              </option>
            ))}
          </select>
        )}
      </div>

      {selectedAutomation && selectedAutomation.params.length > 0 && (
        <div>
          <label className="form-label">Action Parameters</label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {selectedAutomation.params.map((param) => (
              <div key={param}>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 500,
                    color: 'var(--color-text-secondary)',
                    marginBottom: 4,
                    textTransform: 'capitalize',
                  }}
                >
                  {param}
                </div>
                <input
                  className="form-input"
                  value={data.actionParams?.[param] || ''}
                  onChange={(e) =>
                    onChange({
                      actionParams: { ...(data.actionParams || {}), [param]: e.target.value },
                    })
                  }
                  placeholder={`Enter ${param}...`}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
