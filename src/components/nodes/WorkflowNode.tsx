import { memo, useCallback } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { WorkflowNodeData } from '../../types';
import { NODE_COLORS, NODE_ICONS } from '../../types';
import { useWorkflowStore } from '../../store';

function WorkflowNodeComponent({ id, data, selected }: NodeProps) {
  const nodeData = data as unknown as WorkflowNodeData;
  const deleteNode = useWorkflowStore((s) => s.deleteNode);
  const setSelectedNodeId = useWorkflowStore((s) => s.setSelectedNodeId);

  const color = NODE_COLORS[nodeData.nodeType];
  const icon = NODE_ICONS[nodeData.nodeType];

  const handleDelete = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      deleteNode(id);
    },
    [id, deleteNode]
  );

  const handleClick = useCallback(() => {
    setSelectedNodeId(id);
  }, [id, setSelectedNodeId]);

  return (
    <div
      className={`workflow-node ${selected ? 'selected' : ''}`}
      onClick={handleClick}
      style={{ minWidth: 190 }}
    >
      {/* Delete button */}
      <button className="delete-btn" onClick={handleDelete} title="Delete node">
        ×
      </button>

      {/* Source handle (output) — not on Start */}
      {nodeData.nodeType !== 'end' && (
        <Handle
          type="source"
          position={Position.Bottom}
          style={{ background: color, borderColor: color }}
        />
      )}

      {/* Target handle (input) — not on End */}
      {nodeData.nodeType !== 'start' && (
        <Handle
          type="target"
          position={Position.Top}
          style={{ background: color, borderColor: color }}
        />
      )}

      {/* Color accent bar */}
      <div
        style={{
          height: 4,
          background: color,
          borderRadius: '10px 10px 0 0',
        }}
      />

      {/* Content */}
      <div style={{ padding: '12px 14px 14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <span
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: `${color}22`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 14,
              flexShrink: 0,
            }}
          >
            {icon}
          </span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                color,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                lineHeight: 1,
                marginBottom: 2,
              }}
            >
              {nodeData.nodeType === 'automatedStep' ? 'Auto Step' : nodeData.nodeType}
            </div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: 'var(--color-text-primary)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {nodeData.title || 'Untitled'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(WorkflowNodeComponent);
