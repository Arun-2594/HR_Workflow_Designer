import type { WorkflowNode, WorkflowEdge, ValidationError } from '../types';

export function validateWorkflow(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[]
): ValidationError[] {
  const errors: ValidationError[] = [];

  // Check for start node
  const startNodes = nodes.filter((n) => (n.data as { nodeType: string }).nodeType === 'start');
  if (startNodes.length === 0) {
    errors.push({ message: 'Workflow must have exactly one Start node' });
  } else if (startNodes.length > 1) {
    startNodes.slice(1).forEach((n) =>
      errors.push({ nodeId: n.id, message: 'Only one Start node is allowed' })
    );
  }

  // Check for end node
  const endNodes = nodes.filter((n) => (n.data as { nodeType: string }).nodeType === 'end');
  if (endNodes.length === 0) {
    errors.push({ message: 'Workflow must have at least one End node' });
  }

  // Check for disconnected nodes
  if (nodes.length > 0) {
    const connectedNodeIds = new Set<string>();
    edges.forEach((e) => {
      connectedNodeIds.add(e.source);
      connectedNodeIds.add(e.target);
    });

    if (nodes.length > 1) {
      nodes.forEach((n) => {
        if (!connectedNodeIds.has(n.id)) {
          errors.push({
            nodeId: n.id,
            message: `"${(n.data as { title: string }).title || 'Untitled'}" is disconnected from the workflow`,
          });
        }
      });
    }
  }

  // Check for cycles using DFS
  if (nodes.length > 0 && edges.length > 0) {
    const hasCycle = detectCycle(nodes, edges);
    if (hasCycle) {
      errors.push({ message: 'Workflow contains a cycle — only DAGs are allowed' });
    }
  }

  return errors;
}

function detectCycle(nodes: WorkflowNode[], edges: WorkflowEdge[]): boolean {
  const adjacency = new Map<string, string[]>();
  nodes.forEach((n) => adjacency.set(n.id, []));
  edges.forEach((e) => {
    if (adjacency.has(e.source)) {
      adjacency.get(e.source)!.push(e.target);
    }
  });

  const WHITE = 0, GRAY = 1, BLACK = 2;
  const color = new Map<string, number>();
  nodes.forEach((n) => color.set(n.id, WHITE));

  function dfs(nodeId: string): boolean {
    color.set(nodeId, GRAY);
    const neighbors = adjacency.get(nodeId) || [];
    for (const neighbor of neighbors) {
      if (color.get(neighbor) === GRAY) return true;
      if (color.get(neighbor) === WHITE && dfs(neighbor)) return true;
    }
    color.set(nodeId, BLACK);
    return false;
  }

  for (const node of nodes) {
    if (color.get(node.id) === WHITE) {
      if (dfs(node.id)) return true;
    }
  }

  return false;
}

let nodeIdCounter = 1;

export function generateNodeId(): string {
  return `node-${Date.now()}-${nodeIdCounter++}`;
}

export function getDefaultNodeData(
  nodeType: string
): Record<string, unknown> {
  switch (nodeType) {
    case 'start':
      return { nodeType: 'start', title: 'Start', startTitle: '', metadata: [] };
    case 'task':
      return {
        nodeType: 'task',
        title: 'New Task',
        description: '',
        assignee: '',
        dueDate: '',
        customFields: [],
      };
    case 'approval':
      return {
        nodeType: 'approval',
        title: 'Approval',
        approverRole: 'Manager',
        autoApproveThreshold: 0,
      };
    case 'automatedStep':
      return {
        nodeType: 'automatedStep',
        title: 'Auto Step',
        actionId: '',
        actionParams: {},
      };
    case 'end':
      return { nodeType: 'end', title: 'End', endMessage: '', showSummary: false };
    default:
      return { nodeType: 'task', title: 'Unknown' };
  }
}
