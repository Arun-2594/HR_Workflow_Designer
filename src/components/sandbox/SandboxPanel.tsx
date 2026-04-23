import { useWorkflowStore } from '../../store';
import { useSimulate } from '../../hooks/useSimulate';
import { NODE_COLORS, NODE_ICONS } from '../../types';

export default function SandboxPanel() {
  const nodes = useWorkflowStore((s) => s.nodes);
  const edges = useWorkflowStore((s) => s.edges);
  const isSandboxOpen = useWorkflowStore((s) => s.isSandboxOpen);
  const setSandboxOpen = useWorkflowStore((s) => s.setSandboxOpen);

  const { isSimulating, result, validationErrors, runSimulation, reset } = useSimulate();

  if (!isSandboxOpen) return null;

  const handleRun = () => {
    runSimulation(nodes, edges);
  };

  const handleClose = () => {
    setSandboxOpen(false);
    reset();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className="animate-fade-in"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(4px)',
        }}
      />

      {/* Modal */}
      <div
        className="animate-slide-up"
        style={{
          position: 'relative',
          width: '90%',
          maxWidth: 640,
          maxHeight: '80vh',
          background: 'var(--color-bg-secondary)',
          border: '1px solid var(--color-border)',
          borderRadius: 16,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '20px 24px',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontSize: 16, fontWeight: 700 }}>🧪 Workflow Sandbox</div>
            <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 2 }}>
              Validate and simulate your workflow execution
            </div>
          </div>
          <button
            onClick={handleClose}
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: 'var(--color-bg-tertiary)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-text-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: 16,
            }}
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflow: 'auto', padding: '20px 24px' }}>
          {/* Validation errors */}
          {validationErrors.length > 0 && (
            <div style={{ marginBottom: 20 }}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: 'var(--color-error)',
                  marginBottom: 8,
                }}
              >
                ❌ Validation Errors
              </div>
              <div
                style={{
                  background: 'rgba(239,68,68,0.08)',
                  border: '1px solid rgba(239,68,68,0.2)',
                  borderRadius: 10,
                  padding: 12,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                {validationErrors.map((err, i) => (
                  <div
                    key={i}
                    style={{
                      fontSize: 13,
                      color: 'var(--color-error)',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 6,
                    }}
                  >
                    <span style={{ flexShrink: 0 }}>•</span>
                    {err.message}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Simulation results */}
          {result && result.success && (
            <div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: 'var(--color-success)',
                  marginBottom: 12,
                }}
              >
                ✅ Simulation Complete — {result.steps.length} steps executed
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {result.steps.map((step, i) => (
                  <div
                    key={step.nodeId}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 12,
                      position: 'relative',
                    }}
                  >
                    {/* Timeline line */}
                    {i < result.steps.length - 1 && (
                      <div
                        style={{
                          position: 'absolute',
                          left: 15,
                          top: 32,
                          bottom: -8,
                          width: 2,
                          background: 'var(--color-border)',
                        }}
                      />
                    )}

                    {/* Icon */}
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 8,
                        background: `${NODE_COLORS[step.nodeType]}22`,
                        border: `1px solid ${NODE_COLORS[step.nodeType]}44`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 14,
                        flexShrink: 0,
                        zIndex: 1,
                      }}
                    >
                      {NODE_ICONS[step.nodeType]}
                    </div>

                    {/* Content */}
                    <div
                      style={{
                        flex: 1,
                        paddingBottom: 20,
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          marginBottom: 2,
                        }}
                      >
                        <span style={{ fontSize: 13, fontWeight: 600 }}>{step.title}</span>
                        <span
                          style={{
                            fontSize: 10,
                            fontWeight: 700,
                            padding: '2px 8px',
                            borderRadius: 4,
                            textTransform: 'uppercase',
                            background:
                              step.status === 'completed'
                                ? 'rgba(34,197,94,0.15)'
                                : step.status === 'pending'
                                ? 'rgba(245,158,11,0.15)'
                                : 'rgba(239,68,68,0.15)',
                            color:
                              step.status === 'completed'
                                ? 'var(--color-success)'
                                : step.status === 'pending'
                                ? 'var(--color-warning)'
                                : 'var(--color-error)',
                          }}
                        >
                          {step.status}
                        </span>
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
                        {step.nodeType.toUpperCase()} • {new Date(step.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Empty state */}
          {!result && validationErrors.length === 0 && (
            <div
              style={{
                textAlign: 'center',
                padding: '40px 20px',
                color: 'var(--color-text-muted)',
              }}
            >
              <div style={{ fontSize: 36, marginBottom: 12 }}>🚀</div>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4, color: 'var(--color-text-secondary)' }}>
                Ready to test
              </div>
              <div style={{ fontSize: 12 }}>
                Click "Run Simulation" to validate and execute your workflow
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          style={{
            padding: '16px 24px',
            borderTop: '1px solid var(--color-border)',
            display: 'flex',
            gap: 8,
            justifyContent: 'flex-end',
          }}
        >
          <button className="btn btn-secondary" onClick={handleClose}>
            Close
          </button>
          <button
            className="btn btn-primary"
            onClick={handleRun}
            disabled={isSimulating}
            style={{ opacity: isSimulating ? 0.7 : 1 }}
          >
            {isSimulating ? (
              <>
                <span
                  style={{
                    width: 14,
                    height: 14,
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderTop: '2px solid white',
                    borderRadius: '50%',
                    animation: 'spin 0.6s linear infinite',
                    display: 'inline-block',
                  }}
                />
                Simulating...
              </>
            ) : (
              '▶ Run Simulation'
            )}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
