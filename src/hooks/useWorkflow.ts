import { useCallback } from 'react';
import { useWorkflowStore } from '../store';
import type { WorkflowNode, WorkflowNodeData, NodeType } from '../types';
import { generateNodeId, getDefaultNodeData } from '../utils';

export function useWorkflow() {
  const {
    nodes, edges, addNode, deleteNode, deleteEdge,
    updateNodeData, setSelectedNodeId, selectedNodeId,
    workflowTitle, setWorkflowTitle,
  } = useWorkflowStore();

  const createNode = useCallback(
    (nodeType: NodeType, position: { x: number; y: number }) => {
      const id = generateNodeId();
      const data = getDefaultNodeData(nodeType) as WorkflowNodeData;
      const newNode: WorkflowNode = {
        id,
        type: 'workflowNode',
        position,
        data,
      };
      addNode(newNode);
      return newNode;
    },
    [addNode]
  );

  const getSelectedNode = useCallback(() => {
    return nodes.find((n) => n.id === selectedNodeId) || null;
  }, [nodes, selectedNodeId]);

  return {
    nodes,
    edges,
    createNode,
    deleteNode,
    deleteEdge,
    updateNodeData,
    selectedNodeId,
    setSelectedNodeId,
    getSelectedNode,
    workflowTitle,
    setWorkflowTitle,
  };
}
