import type { ApprovalNodeData } from '../../types';

interface Props {
  data: ApprovalNodeData;
  onChange: (data: Partial<ApprovalNodeData>) => void;
}

export default function ApprovalForm({ data, onChange }: Props) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <label className="form-label">Title</label>
        <input
          className="form-input"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="e.g. Manager Approval"
        />
      </div>

      <div>
        <label className="form-label">Approver Role</label>
        <select
          className="form-select"
          value={data.approverRole || 'Manager'}
          onChange={(e) =>
            onChange({ approverRole: e.target.value as ApprovalNodeData['approverRole'] })
          }
        >
          <option value="Manager">Manager</option>
          <option value="HRBP">HRBP</option>
          <option value="Director">Director</option>
        </select>
      </div>

      <div>
        <label className="form-label">Auto-Approve Threshold (days)</label>
        <input
          className="form-input"
          type="number"
          min={0}
          value={data.autoApproveThreshold ?? 0}
          onChange={(e) => onChange({ autoApproveThreshold: Number(e.target.value) })}
          placeholder="0 = disabled"
        />
        <div
          style={{
            fontSize: 11,
            color: 'var(--color-text-muted)',
            marginTop: 4,
          }}
        >
          Auto-approve if no response within this many days. Set to 0 to disable.
        </div>
      </div>
    </div>
  );
}
