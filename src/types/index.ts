import type { Node, Edge } from '@xyflow/react';

export type NodeType = 'start' | 'task' | 'approval' | 'automatedStep' | 'end';

export interface BaseNodeData {
  nodeType: NodeType;
  title: string;
  [key: string]: unknown;
}

export interface StartNodeData extends BaseNodeData {
  nodeType: 'start';
  startTitle: string;
  metadata: { key: string; value: string }[];
}

export interface TaskNodeData extends BaseNodeData {
  nodeType: 'task';
  description: string;
  assignee: string;
  dueDate: string;
  customFields: { key: string; value: string }[];
}

export interface ApprovalNodeData extends BaseNodeData {
  nodeType: 'approval';
  approverRole: 'Manager' | 'HRBP' | 'Director';
  autoApproveThreshold: number;
}

export interface AutomatedStepNodeData extends BaseNodeData {
  nodeType: 'automatedStep';
  actionId: string;
  actionParams: Record<string, string>;
}

export interface EndNodeData extends BaseNodeData {
  nodeType: 'end';
  endMessage: string;
  showSummary: boolean;
}

export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedStepNodeData
  | EndNodeData;

export type WorkflowNode = Node<WorkflowNodeData, string>;
export type WorkflowEdge = Edge;

export interface Automation {
  id: string;
  label: string;
  params: string[];
}

export interface SimulationStep {
  nodeId: string;
  nodeType: NodeType;
  title: string;
  status: 'completed' | 'pending' | 'failed';
  timestamp: string;
}

export interface SimulationResult {
  success: boolean;
  steps: SimulationStep[];
  errors: string[];
}

export interface ValidationError {
  nodeId?: string;
  message: string;
}

export const NODE_COLORS: Record<NodeType, string> = {
  start: '#22c55e',
  task: '#3b82f6',
  approval: '#f59e0b',
  automatedStep: '#a855f7',
  end: '#ef4444',
};

export const NODE_ICONS: Record<NodeType, string> = {
  start: '▶',
  task: '📋',
  approval: '✅',
  automatedStep: '⚡',
  end: '⏹',
};

export const NODE_LABELS: Record<NodeType, string> = {
  start: 'Start Node',
  task: 'Task Node',
  approval: 'Approval Node',
  automatedStep: 'Auto Step',
  end: 'End Node',
};
