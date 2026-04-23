import { type DragEvent, useCallback } from 'react';
import type { NodeType } from '../../types';
import { NODE_COLORS, NODE_ICONS, NODE_LABELS } from '../../types';

const nodeTypes: NodeType[] = ['start', 'task', 'approval', 'automatedStep', 'end'];

const navItems = [
  { icon: '📊', label: 'Dashboard', active: false },
  { icon: '🔀', label: 'Workflows', active: true },
  { icon: '⚙️', label: 'Settings', active: false },
];

export default function Sidebar() {
  const onDragStart = useCallback(
    (event: DragEvent<HTMLDivElement>, nodeType: NodeType) => {
      event.dataTransfer.setData('application/reactflow', nodeType);
      event.dataTransfer.effectAllowed = 'move';
    },
    []
  );

  return (
    <aside
      style={{
        width: 'var(--sidebar-width)',
        height: '100%',
        background: 'var(--color-bg-secondary)',
        borderRight: '1px solid var(--color-border)',
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
        zIndex: 20,
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: '20px 20px 16px',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 16,
              fontWeight: 800,
              color: 'white',
            }}
          >
            HR
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-text-primary)' }}>
              HR Workflow
            </div>
            <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
              Designer Studio
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ padding: '12px 12px 8px' }}>
        {navItems.map((item) => (
          <div
            key={item.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '9px 12px',
              borderRadius: 8,
              cursor: 'pointer',
              fontSize: 13,
              fontWeight: item.active ? 600 : 400,
              color: item.active ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
              background: item.active ? 'var(--color-bg-tertiary)' : 'transparent',
              transition: 'all 0.15s ease',
              marginBottom: 2,
            }}
          >
            <span style={{ fontSize: 15 }}>{item.icon}</span>
            {item.label}
            {item.active && (
              <div
                style={{
                  marginLeft: 'auto',
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: 'var(--color-accent)',
                }}
              />
            )}
          </div>
        ))}
      </nav>

      {/* Divider */}
      <div
        style={{
          height: 1,
          background: 'var(--color-border)',
          margin: '4px 16px 12px',
        }}
      />

      {/* Node palette */}
      <div style={{ padding: '0 12px', flex: 1, overflow: 'auto' }}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: 'var(--color-text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            padding: '0 8px 8px',
          }}
        >
          Node Palette
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {nodeTypes.map((type) => (
            <div
              key={type}
              draggable
              onDragStart={(e) => onDragStart(e, type)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                borderRadius: 8,
                cursor: 'grab',
                border: '1px solid transparent',
                transition: 'all 0.15s ease',
                background: 'transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--color-bg-tertiary)';
                e.currentTarget.style.borderColor = 'var(--color-border)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.borderColor = 'transparent';
              }}
            >
              <span
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: `${NODE_COLORS[type]}18`,
                  border: `1px solid ${NODE_COLORS[type]}33`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 15,
                  flexShrink: 0,
                }}
              >
                {NODE_ICONS[type]}
              </span>
              <div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: 'var(--color-text-primary)',
                    lineHeight: 1.2,
                  }}
                >
                  {NODE_LABELS[type]}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: 'var(--color-text-muted)',
                    marginTop: 1,
                  }}
                >
                  Drag to canvas
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          padding: '16px 20px',
          borderTop: '1px solid var(--color-border)',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #6366f1, #ec4899)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 12,
            fontWeight: 700,
            color: 'white',
          }}
        >
          A
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-primary)' }}>
            Admin User
          </div>
          <div style={{ fontSize: 10, color: 'var(--color-text-muted)' }}>HR Department</div>
        </div>
      </div>
    </aside>
  );
}
