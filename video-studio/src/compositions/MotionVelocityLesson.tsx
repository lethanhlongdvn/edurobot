import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { EduRobotFrame } from '../components/EduRobotFrame';
import { COLORS } from '../theme';

export const motionVelocitySchema = z.object({
  lessonTitle: z.string(),
  week: z.string(),
  period: z.string(),
  distanceKm: z.number().positive(),
  timeHours: z.number().positive(),
});

export type MotionVelocityProps = z.infer<typeof motionVelocitySchema>;

export const MotionVelocityLesson: React.FC<MotionVelocityProps> = ({
  lessonTitle,
  week,
  period,
  distanceKm,
  timeHours,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const velocity = distanceKm / timeHours;
  const velocityText = Number.isInteger(velocity) ? String(velocity) : velocity.toFixed(1).replace('.', ',');

  const stepLabel =
    frame < 220
      ? '1. Quan sát chuyển động'
      : frame < 400
        ? '2. Công thức v = s : t'
        : '3. Ví dụ thực hành';

  const progress1 = interpolate(frame, [30, 170], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const formulaPop = spring({
    frame: Math.max(0, frame - 225),
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  return (
    <EduRobotFrame
      badge={`Toán 5 • Tuần ${week} • Tiết ${period}`}
      title={lessonTitle}
      stepLabel={stepLabel}
    >
      {frame < 220 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 28, fontWeight: 900, color: COLORS.navy, textAlign: 'center' }}>
            Trong {timeHours} giờ, ô tô đi được quãng đường {distanceKm} km
          </div>

          <div
            style={{
              background: '#EFF6FF',
              borderRadius: 22,
              padding: '28px 36px',
              border: '2px solid #BFDBFE',
            }}
          >
            <svg width="1040" height="150" viewBox="0 0 1040 150">
              <line x1="60" y1="105" x2="980" y2="105" stroke="#94A3B8" strokeWidth="8" strokeLinecap="round" />
              <line
                x1="60"
                y1="105"
                x2={60 + 920 * progress1}
                y2="105"
                stroke={COLORS.blue}
                strokeWidth="8"
                strokeLinecap="round"
              />
              <g transform={`translate(${60 + 880 * progress1}, 42)`}>
                <rect x="0" y="14" width="68" height="28" rx="8" fill={COLORS.orange} />
                <rect x="12" y="2" width="38" height="18" rx="6" fill="#FDBA74" />
                <circle cx="16" cy="44" r="8" fill={COLORS.navy} />
                <circle cx="52" cy="44" r="8" fill={COLORS.navy} />
              </g>
              <text x="60" y="138" fontSize="20" fontWeight="800" fill={COLORS.navy}>
                0 km
              </text>
              <text x="980" y="138" fontSize="20" fontWeight="800" fill={COLORS.blue} textAnchor="end">
                {distanceKm} km ({timeHours} giờ)
              </text>
            </svg>
          </div>

          <div style={{ textAlign: 'center', fontSize: 26, fontWeight: 800, color: COLORS.primary }}>
            Trung bình mỗi giờ ô tô đi được: {distanceKm} : {timeHours} = {velocityText} (km/h)
          </div>
        </div>
      )}

      {frame >= 220 && frame < 400 && (
        <div
          style={{
            transform: `scale(${formulaPop})`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.navy, maxWidth: 920 }}>
            Muốn tính <span style={{ color: COLORS.rose }}>vận tốc (v)</span> ta lấy{' '}
            <span style={{ color: COLORS.blue }}>quãng đường (s)</span> chia cho{' '}
            <span style={{ color: COLORS.emerald }}>thời gian (t)</span>.
          </div>
          <div
            style={{
              background: '#FFF1F2',
              border: '3px solid #FDA4AF',
              borderRadius: 999,
              padding: '20px 64px',
              fontSize: 60,
              fontWeight: 900,
              color: COLORS.rose,
            }}
          >
            v = s : t
          </div>
        </div>
      )}

      {frame >= 400 && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 20,
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 900, color: COLORS.blue }}>
            ÁP DỤNG CÔNG THỨC
          </div>
          <div
            style={{
              background: '#F0FDF4',
              border: `3px solid ${COLORS.emerald}`,
              borderRadius: 24,
              padding: '24px 48px',
              fontSize: 38,
              fontWeight: 900,
              color: COLORS.navy,
            }}
          >
            v = {distanceKm} : {timeHours} = <span style={{ color: COLORS.emerald }}>{velocityText} km/h</span>
          </div>
        </div>
      )}
    </EduRobotFrame>
  );
};
