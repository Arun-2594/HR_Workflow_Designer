import { useCallback, useRef, type DragEvent } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  type ReactFlowInstance,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { useWorkflowStore } from './store';
import type { NodeType, WorkflowNodeData } from './types';
import { NODE_COLORS } from './types';
import { generateNodeId, getDefaultNodeData } from './utils';
import WorkflowNodeComponent from './components/nodes/WorkflowNode';
import Sidebar from './components/sidebar/Sidebar';
import NodeConfigPanel from './components/forms/NodeConfigPanel';
import SandboxPanel from './components/sandbox/SandboxPanel';

const nodeTypes = {
  workflowNode: WorkflowNodeComponent,
};

export default function App() {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    setSelectedNodeId,
    workflowTitle,
    setWorkflowTitle,
    setSandboxOpen,
    exportWorkflow,
    importWorkflow,
    undo,
    redo,
    canUndo,
    canRedo,
    pushHistory,
  } = useWorkflowStore();

  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const rfInstance = useRef<ReactFlowInstance | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const onInit = useCallback((instance: ReactFlowInstance) => {
    rfInstance.current = instance;
  }, []);

  const onDragOver = useCallback((event: DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: DragEvent) => {
      event.preventDefault();
      const nodeType = event.dataTransfer.getData('application/reactflow') as NodeType;
      if (!nodeType || !rfInstance.current) return;

      const position = rfInstance.current.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = {
        id: generateNodeId(),
        type: 'workflowNode',
        position,
        data: getDefaultNodeData(nodeType) as WorkflowNodeData,
      };

      addNode(newNode);
    },
    [addNode]
  );

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: { id: string }) => {
      setSelectedNodeId(node.id);
    },
    [setSelectedNodeId]
  );

  const onPaneClick = useCallback(() => {
    setSelectedNodeId(null);
  }, [setSelectedNodeId]);

  const handleExport = useCallback(() => {
    const json = exportWorkflow();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${workflowTitle.replace(/\s+/g, '_').toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [exportWorkflow, workflowTitle]);

  const handleImport = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const text = ev.target?.result as string;
        importWorkflow(text);
      };
      reader.readAsText(file);
      e.target.value = '';
    },
    [importWorkflow]
  );

  const onNodesDelete = useCallback(() => {
    pushHistory();
  }, [pushHistory]);

  const onEdgesDelete = useCallback(() => {
    pushHistory();
  }, [pushHistory]);

  return (
    <div style={{ display: 'flex', width: '100%', height: '100%' }}>
      {/* Left Sidebar */}
      <Sidebar />

      {/* Main area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Toolbar */}
        <div
          style={{
            height: 'var(--toolbar-height)',
            background: 'var(--color-bg-secondary)',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 20px',
            gap: 12,
            flexShrink: 0,
          }}
        >
          {/* Title */}
          <input
            value={workflowTitle}
            onChange={(e) => setWorkflowTitle(e.target.value)}
            style={{
              background: 'transparent',
              border: '1px solid transparent',
              borderRadius: 6,
              padding: '4px 8px',
              fontSize: 15,
              fontWeight: 700,
              color: 'var(--color-text-primary)',
              fontFamily: 'Inter, sans-serif',
              minWidth: 160,
              outline: 'none',
              transition: 'border-color 0.15s ease',
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = 'var(--color-border)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = 'transparent';
            }}
          />

          <div style={{ flex: 1 }} />

          {/* Undo / Redo */}
          <button
            className="btn btn-secondary btn-sm"
            onClick={undo}
            disabled={!canUndo()}
            style={{ opacity: canUndo() ? 1 : 0.4 }}
            title="Undo"
          >
            ↩
          </button>
          <button
            className="btn btn-secondary btn-sm"
            onClick={redo}
            disabled={!canRedo()}
            style={{ opacity: canRedo() ? 1 : 0.4 }}
            title="Redo"
          >
            ↪
          </button>

          <div
            style={{
              width: 1,
              height: 24,
              background: 'var(--color-border)',
            }}
          />

          {/* Import */}
          <button className="btn btn-secondary btn-sm" onClick={handleImport}>
            📂 Import
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />

          {/* Export */}
          <button className="btn btn-secondary btn-sm" onClick={handleExport}>
            💾 Export
          </button>

          <div
            style={{
              width: 1,
              height: 24,
              background: 'var(--color-border)',
            }}
          />

          {/* Test */}
          <button className="btn btn-primary btn-sm" onClick={() => setSandboxOpen(true)}>
            🧪 Test Workflow
          </button>
        </div>

        {/* Canvas + Panel */}
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
          {/* React Flow Canvas */}
          <div ref={reactFlowWrapper} style={{ flex: 1 }}>
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onInit={onInit}
              onDrop={onDrop}
              onDragOver={onDragOver}
              onNodeClick={onNodeClick}
              onPaneClick={onPaneClick}
              onNodesDelete={onNodesDelete}
              onEdgesDelete={onEdgesDelete}
              nodeTypes={nodeTypes}
              fitView
              deleteKeyCode={['Delete', 'Backspace']}
              proOptions={{ hideAttribution: true }}
              defaultEdgeOptions={{
                animated: true,
                type: 'default',
              }}
              style={{ width: '100%', height: '100%' }}
            >
              <Background
                variant={BackgroundVariant.Dots}
                gap={20}
                size={1}
                color="#2a2d3e"
              />
              <Controls
                showInteractive={false}
                position="bottom-left"
              />
              <MiniMap
                pannable
                zoomable
                nodeColor={(node) => {
                  const data = node.data as unknown as WorkflowNodeData;
                  return NODE_COLORS[data?.nodeType] || '#666';
                }}
                style={{
                  width: 150,
                  height: 100,
                }}
                position="bottom-right"
              />
            </ReactFlow>
          </div>

          {/* Right Config Panel */}
          <NodeConfigPanel />
        </div>
      </div>

      {/* Sandbox modal */}
      <SandboxPanel />
    </div>
  );
}
