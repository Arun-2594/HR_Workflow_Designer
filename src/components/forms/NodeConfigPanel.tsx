import { useMemo } from 'react';
import { useWorkflowStore } from '../../store';
import { NODE_COLORS, NODE_ICONS, type WorkflowNodeData } from '../../types';
import StartForm from './StartForm';
import TaskForm from './TaskForm';
import ApprovalForm from './ApprovalForm';
import AutoStepForm from './AutoStepForm';
import EndForm from './EndForm';

export default function NodeConfigPanel() {
  const nodes = useWorkflowStore((s) => s.nodes);
  const selectedNodeId = useWorkflowStore((s) => s.selectedNodeId);
  const isPanelOpen = useWorkflowStore((s) => s.isPanelOpen);
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);
  const setPanelOpen = useWorkflowStore((s) => s.setPanelOpen);
  const deleteNode = useWorkflowStore((s) => s.deleteNode);

  const selectedNode = useMemo(
    () => nodes.find((n) => n.id === selectedNodeId),
    [nodes, selectedNodeId]
  );

  if (!isPanelOpen || !selectedNode) return null;

  const data = selectedNode.data as unknown as WorkflowNodeData;
  const color = NODE_COLORS[data.nodeType];
  const icon = NODE_ICONS[data.nodeType];

  const handleChange = (partial: Partial<WorkflowNodeData>) => {
    updateNodeData(selectedNode.id, partial);
  };

  const handleDelete = () => {
    deleteNode(selectedNode.id);
  };

  return (
    <div
      className="animate-slide-in-right"
      style={{
        width: 'var(--panel-width)',
        height: '100%',
        background: 'var(--color-bg-secondary)',
        borderLeft: '1px solid var(--color-border)',
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
        zIndex: 20,
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--color-border)',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <span
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: `${color}22`,
            border: `1px solid ${color}44`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 15,
          }}
        >
          {icon}
        </span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-text-primary)' }}>
            {data.title || 'Untitled'}
          </div>
          <div style={{ fontSize: 11, color, fontWeight: 600, textTransform: 'uppercase' }}>
            {data.nodeType === 'automatedStep' ? 'Automated Step' : data.nodeType} Node
          </div>
        </div>
        <button
          onClick={() => setPanelOpen(false)}
          style={{
            width: 28,
            height: 28,
            borderRadius: 6,
            background: 'var(--color-bg-tertiary)',
            border: '1px solid var(--color-border)',
            color: 'var(--color-text-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            fontSize: 14,
          }}
        >
          ×
        </button>
      </div>

      {/* Form */}
      <div style={{ flex: 1, overflow: 'auto', padding: '20px' }}>
        {data.nodeType === 'start' && (
          <StartForm
            data={data as import('../../types').StartNodeData}
            onChange={handleChange}
          />
        )}
        {data.nodeType === 'task' && (
          <TaskForm
            data={data as import('../../types').TaskNodeData}
            onChange={handleChange}
          />
        )}
        {data.nodeType === 'approval' && (
          <ApprovalForm
            data={data as import('../../types').ApprovalNodeData}
            onChange={handleChange}
          />
        )}
        {data.nodeType === 'automatedStep' && (
          <AutoStepForm
            data={data as import('../../types').AutomatedStepNodeData}
            onChange={handleChange}
          />
        )}
        {data.nodeType === 'end' && (
          <EndForm
            data={data as import('../../types').EndNodeData}
            onChange={handleChange}
          />
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          padding: '16px 20px',
          borderTop: '1px solid var(--color-border)',
          display: 'flex',
          gap: 8,
        }}
      >
        <button className="btn btn-danger" style={{ flex: 1 }} onClick={handleDelete}>
          🗑 Delete Node
        </button>
      </div>
    </div>
  );
}
