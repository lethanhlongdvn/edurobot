import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY } from '../theme';

interface EduRobotFrameProps {
  badge: string;
  title: string;
  stepLabel: string;
  children: React.ReactNode;
}

export const EduRobotFrame: React.FC<EduRobotFrameProps> = ({
  badge,
  title,
  stepLabel,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = Math.min(100, Math.max(0, (frame / Math.max(1, durationInFrames - 1)) * 100));

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT_FAMILY,
        background: `linear-gradient(135deg, ${COLORS.bgLight} 0%, #E0E7FF 55%, #F0F9FF 100%)`,
        color: COLORS.navy,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '28px 40px 24px',
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      {/* Decorative soft aurora blobs */}
      <div
        style={{
          position: 'absolute',
          top: -120,
          right: -100,
          width: 420,
          height: 420,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(79, 70, 229, 0.14) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -140,
          left: -80,
          width: 460,
          height: 460,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(14, 165, 233, 0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top Header Bar */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'rgba(255, 255, 255, 0.85)',
          border: '2px solid rgba(255, 255, 255, 0.9)',
          borderRadius: 22,
          padding: '12px 22px',
          boxShadow: '0 10px 28px rgba(79, 70, 229, 0.08)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 14,
              background: `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.primary})`,
              color: COLORS.white,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 24,
              fontWeight: 900,
              boxShadow: '0 6px 14px rgba(37, 99, 235, 0.3)',
            }}
          >
            E
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 18, fontWeight: 900, color: COLORS.blue }}>EduRobot 5</span>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 800,
                  color: COLORS.primary,
                  background: '#E0E7FF',
                  padding: '3px 10px',
                  borderRadius: 999,
                }}
              >
                {badge}
              </span>
            </div>
            <span style={{ fontSize: 15, fontWeight: 800, color: COLORS.navy }}>{title}</span>
          </div>
        </div>

        <div
          style={{
            fontSize: 15,
            fontWeight: 800,
            color: COLORS.white,
            background: `linear-gradient(135deg, ${COLORS.orange}, #EA580C)`,
            padding: '8px 18px',
            borderRadius: 999,
            boxShadow: '0 4px 12px rgba(249, 115, 22, 0.25)',
          }}
        >
          {stepLabel}
        </div>
      </div>

      {/* Main Content Card */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          flex: 1,
          marginTop: 18,
          marginBottom: 16,
          background: 'rgba(255, 255, 255, 0.94)',
          borderRadius: 28,
          border: '2px solid rgba(255, 255, 255, 0.95)',
          boxShadow: '0 18px 40px rgba(30, 27, 75, 0.08)',
          padding: '24px 32px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {children}
      </div>

      {/* Bottom Progress Bar */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <div
          style={{
            flex: 1,
            height: 8,
            borderRadius: 999,
            background: 'rgba(79, 70, 229, 0.15)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: '100%',
              borderRadius: 999,
              background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.primary}, ${COLORS.sky})`,
            }}
          />
        </div>
        <span style={{ fontSize: 13, fontWeight: 700, color: COLORS.muted, minWidth: 90, textAlign: 'right' }}>
          Video minh họa
        </span>
      </div>
    </AbsoluteFill>
  );
};
