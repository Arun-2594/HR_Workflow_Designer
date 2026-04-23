import type { Automation, SimulationResult, WorkflowNode, WorkflowEdge } from '../types';

const automations: Automation[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'slack_notify', label: 'Slack Notification', params: ['channel', 'message'] },
];

export async function getAutomations(): Promise<Automation[]> {
  await new Promise((r) => setTimeout(r, 300));
  return automations;
}

export async function simulateWorkflow(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[]
): Promise<SimulationResult> {
  await new Promise((r) => setTimeout(r, 800));

  // Simple BFS traversal from start node
  const startNode = nodes.find((n) => (n.data as { nodeType: string }).nodeType === 'start');
  if (!startNode) {
    return { success: false, steps: [], errors: ['No start node found'] };
  }

  const adjacency = new Map<string, string[]>();
  edges.forEach((e) => {
    if (!adjacency.has(e.source)) adjacency.set(e.source, []);
    adjacency.get(e.source)!.push(e.target);
  });

  const visited = new Set<string>();
  const queue = [startNode.id];
  const steps: SimulationResult['steps'] = [];
  let time = new Date();

  while (queue.length > 0) {
    const current = queue.shift()!;
    if (visited.has(current)) continue;
    visited.add(current);

    const node = nodes.find((n) => n.id === current);
    if (node) {
      time = new Date(time.getTime() + Math.random() * 2000 + 500);
      steps.push({
        nodeId: node.id,
        nodeType: (node.data as { nodeType: string }).nodeType as SimulationResult['steps'][0]['nodeType'],
        title: (node.data as { title: string }).title || 'Untitled',
        status: Math.random() > 0.1 ? 'completed' : 'pending',
        timestamp: time.toISOString(),
      });
    }

    const neighbors = adjacency.get(current) || [];
    neighbors.forEach((n) => {
      if (!visited.has(n)) queue.push(n);
    });
  }

  return { success: true, steps, errors: [] };
}
