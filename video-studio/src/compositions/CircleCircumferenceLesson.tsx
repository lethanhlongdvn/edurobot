import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { EduRobotFrame } from '../components/EduRobotFrame';
import { COLORS } from '../theme';

export const circleCircumferenceSchema = z.object({
  lessonTitle: z.string(),
  week: z.string(),
  period: z.string(),
  demoDiameterDm: z.number().positive(),
});

export type CircleCircumferenceProps = z.infer<typeof circleCircumferenceSchema>;

export const CircleCircumferenceLesson: React.FC<CircleCircumferenceProps> = ({
  lessonTitle,
  week,
  period,
  demoDiameterDm,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stepLabel =
    frame < 165
      ? '1. Chu vi hình tròn là gì?'
      : frame < 420
        ? '2. Lăn hình tròn 1 vòng'
        : frame < 585
          ? '3. Quy tắc & Công thức'
          : '4. Ví dụ áp dụng';

  return (
    <EduRobotFrame
      badge={`Toán 5 • Tuần ${week} • Tiết ${period}`}
      title={lessonTitle}
      stepLabel={stepLabel}
    >
      {frame < 165 && <IntroScene frame={frame} fps={fps} diameterDm={demoDiameterDm} />}
      {frame >= 165 && frame < 420 && <RollExperimentScene frame={frame} fps={fps} diameterDm={demoDiameterDm} />}
      {frame >= 420 && frame < 585 && <FormulaScene frame={frame} fps={fps} />}
      {frame >= 585 && <ExamplesScene frame={frame} fps={fps} />}
    </EduRobotFrame>
  );
};

const IntroScene: React.FC<{ frame: number; fps: number; diameterDm: number }> = ({
  frame,
  fps,
  diameterDm,
}) => {
  const titleScale = spring({ frame, fps, config: { damping: 14, stiffness: 110 } });
  const cardOpacity = interpolate(frame, [16, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const wrapProg = interpolate(frame, [25, 115], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bubbleOpacity = interpolate(frame, [70, 100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const r = 62;
  const circ = 2 * Math.PI * r;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 24,
        textAlign: 'center',
        height: '100%',
      }}
    >
      <div
        style={{
          transform: `scale(${titleScale})`,
          background: 'linear-gradient(135deg, #DBEAFE, #E0E7FF)',
          border: '2px solid #93C5FD',
          borderRadius: 24,
          padding: '16px 36px',
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 800, color: COLORS.blue, marginBottom: 6 }}>
          BÀI 27 • HÌNH HỌC LỚP 5
        </div>
        <div style={{ fontSize: 42, fontWeight: 900, color: COLORS.navy, lineHeight: 1.2 }}>
          CHU VI HÌNH TRÒN
        </div>
      </div>

      <div
        style={{
          opacity: cardOpacity,
          display: 'flex',
          alignItems: 'center',
          gap: 36,
          background: '#F8FAFC',
          border: '2px dashed #93C5FD',
          borderRadius: 24,
          padding: '20px 36px',
          maxWidth: 980,
        }}
      >
        <svg width="210" height="175" viewBox="0 0 210 175">
          <circle cx="105" cy="86" r={r} fill="#FDE68A" stroke="#16A34A" strokeWidth="3" />
          <line x1={105 - r} y1="86" x2={105 + r} y2="86" stroke={COLORS.navy} strokeWidth="2.5" />
          <circle cx="105" cy="86" r="4" fill={COLORS.navy} />
          <text x="105" y="75" fontSize="18" fontWeight="900" fill={COLORS.navy} textAnchor="middle">
            d = {diameterDm} dm
          </text>
          {/* Green string wrapping around */}
          <circle
            cx="105"
            cy="86"
            r={r + 3}
            fill="none"
            stroke="#10B981"
            strokeWidth="7"
            strokeDasharray={2 * Math.PI * (r + 3)}
            strokeDashoffset={2 * Math.PI * (r + 3) * (1 - wrapProg)}
            strokeLinecap="round"
            transform="rotate(90 105 86)"
          />
          <text x="105" y="168" fontSize="16" fontWeight="800" fill="#047857" textAnchor="middle">
            Sợi dây quấn 1 vòng
          </text>
        </svg>

        <div style={{ textAlign: 'left', flex: 1 }}>
          <div style={{ fontSize: 25, fontWeight: 800, color: COLORS.navy, lineHeight: 1.45 }}>
            Độ dài của một đường tròn (hay{' '}
            <span style={{ color: '#047857' }}>sợi dây quấn vừa khít 1 vòng</span>) chính là{' '}
            <span style={{ color: COLORS.blue }}>chu vi hình tròn</span>.
          </div>
          <div
            style={{
              opacity: bubbleOpacity,
              marginTop: 14,
              background: '#EFF6FF',
              borderLeft: `6px solid ${COLORS.blue}`,
              padding: '12px 18px',
              borderRadius: 12,
              fontSize: 20,
              fontWeight: 700,
              color: '#1E40AF',
            }}
          >
            Rô-bốt gợi ý: Hãy lăn hình tròn đúng 1 vòng trên thước thẳng để đo chu vi nhé!
          </div>
        </div>
      </div>
    </div>
  );
};

const RollExperimentScene: React.FC<{ frame: number; fps: number; diameterDm: number }> = ({
  frame,
  fps,
  diameterDm,
}) => {
  const x0 = 135;
  const pxPerDm = 118;
  const R = 118; // d = 2 dm = 236px
  const C_px = Math.PI * 2 * R; // ~741.42px => lands at 6.283 dm
  const yRuler = 248;
  const cy = yRuler - R;

  const rollProg = interpolate(frame, [195, 355], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const cx = x0 + rollProg * C_px;
  const deg = rollProg * 360;
  const endX = x0 + C_px;

  const endPop = spring({
    frame: Math.max(0, frame - 350),
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  const caption =
    frame < 205
      ? `Đặt hình tròn đường kính d = ${diameterDm} dm tại vạch 0 dm trên thước thẳng.`
      : frame < 355
        ? 'Lăn hình tròn đúng 1 vòng 360° — quan sát sợi dây trải thẳng trên thước...'
        : 'Sau 1 vòng lăn, điểm đánh dấu dừng đúng tại 6,28 dm (= 3,14 × 2 dm)!';

  const dmTicks = [0, 1, 2, 3, 4, 5, 6, 7];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '100%',
        gap: 8,
      }}
    >
      <div
        style={{
          fontSize: 23,
          fontWeight: 800,
          color: COLORS.navy,
          textAlign: 'center',
          background: '#F1F5F9',
          padding: '10px 26px',
          borderRadius: 16,
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        {caption}
      </div>

      <svg width="1100" height="340" viewBox="0 0 1100 340" style={{ overflow: 'visible' }}>
        {/* Ruler */}
        <rect x="110" y={yRuler} width="885" height="48" rx="8" fill="#6366F1" stroke="#4338CA" strokeWidth="2.5" />
        {dmTicks.map((dm) => {
          const tx = x0 + dm * pxPerDm;
          return (
            <g key={`dm-${dm}`}>
              <line x1={tx} y1={yRuler} x2={tx} y2={yRuler + 20} stroke="#FFFFFF" strokeWidth="2.5" />
              <text x={tx} y={yRuler + 39} fontSize="18" fontWeight="900" fill="#FFFFFF" textAnchor="middle">
                {dm === 0 ? '0 dm' : dm}
              </text>
              {dm < 7 && (
                <line
                  x1={tx + pxPerDm / 2}
                  y1={yRuler}
                  x2={tx + pxPerDm / 2}
                  y2={yRuler + 12}
                  stroke="#E0E7FF"
                  strokeWidth="1.5"
                />
              )}
            </g>
          );
        })}

        {/* Diameter-multiple markers below ruler */}
        {cx >= x0 + 236 && (
          <g>
            <line x1={x0 + 236} y1={yRuler + 48} x2={x0 + 236} y2={yRuler + 60} stroke={COLORS.blue} strokeWidth="2.5" />
            <text x={x0 + 118} y={yRuler + 76} fontSize="18" fontWeight="900" fill={COLORS.blue} textAnchor="middle">
              1d (2 dm)
            </text>
          </g>
        )}
        {cx >= x0 + 472 && (
          <g>
            <line x1={x0 + 472} y1={yRuler + 48} x2={x0 + 472} y2={yRuler + 60} stroke={COLORS.blue} strokeWidth="2.5" />
            <text x={x0 + 354} y={yRuler + 76} fontSize="18" fontWeight="900" fill={COLORS.blue} textAnchor="middle">
              2d (4 dm)
            </text>
          </g>
        )}
        {cx >= x0 + 708 && (
          <g>
            <line x1={x0 + 708} y1={yRuler + 48} x2={x0 + 708} y2={yRuler + 60} stroke={COLORS.blue} strokeWidth="2.5" />
            <text x={x0 + 590} y={yRuler + 76} fontSize="18" fontWeight="900" fill={COLORS.blue} textAnchor="middle">
              3d (6 dm)
            </text>
          </g>
        )}

        {/* Unspooled emerald string along ruler */}
        {rollProg > 0.01 && (
          <line
            x1={x0}
            y1={yRuler}
            x2={cx}
            y2={yRuler}
            stroke="#10B981"
            strokeWidth="8"
            strokeLinecap="round"
          />
        )}

        {/* Rolling Wheel */}
        <g transform={`translate(${cx}, ${cy}) rotate(${deg})`}>
          <circle cx="0" cy="0" r={R} fill="#FDE68A" fillOpacity="0.92" stroke="#15803D" strokeWidth="3.5" />
          {/* Spokes for clear rotation */}
          <line x1={-R} y1="0" x2={R} y2="0" stroke="#15803D" strokeWidth="2" strokeDasharray="5 5" />
          <line x1="0" y1={-R} x2="0" y2={R} stroke="#15803D" strokeWidth="2" strokeDasharray="5 5" />
          <circle cx="0" cy="0" r="5" fill={COLORS.navy} />

          {/* Remaining wrapped string */}
          {rollProg < 0.995 && (
            <circle
              cx="0"
              cy="0"
              r={R}
              fill="none"
              stroke="#10B981"
              strokeWidth="7"
              strokeDasharray={`${Math.max(0, C_px * (1 - rollProg))} ${C_px}`}
              strokeLinecap="round"
              transform="rotate(90)"
            />
          )}

          {/* Red marker point on perimeter */}
          <circle cx="0" cy={R} r="8" fill={COLORS.rose} stroke="#FFFFFF" strokeWidth="2.5" />
        </g>

        {/* End marker at 6.28 dm */}
        {rollProg >= 0.96 && (
          <g opacity={endPop}>
            <line x1={endX} y1={yRuler - 22} x2={endX} y2={yRuler + 56} stroke={COLORS.rose} strokeWidth="3" strokeDasharray="5 4" />
            <rect x={endX - 96} y={yRuler - 68} width="192" height="40" rx="12" fill="#FFF1F2" stroke="#FDA4AF" strokeWidth="2.5" />
            <text x={endX} y={yRuler - 42} fontSize="20" fontWeight="900" fill={COLORS.rose} textAnchor="middle">
              6,28 dm ≈ 3,14 × d
            </text>
          </g>
        )}
      </svg>

      <div
        style={{
          background: '#EEF2FF',
          border: '2px solid #A5B4FC',
          borderRadius: 16,
          padding: '10px 28px',
          fontSize: 21,
          fontWeight: 800,
          color: COLORS.navy,
          textAlign: 'center',
        }}
      >
        💡 Chu vi hình tròn luôn dài gấp khoảng <span style={{ color: COLORS.rose }}>3,14 lần</span> đường kính (6,28 : 2 = 3,14)!
      </div>
    </div>
  );
};

const FormulaScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const localFrame = Math.max(0, frame - 420);
  const c1 = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 105 } });
  const c2 = spring({ frame: Math.max(0, localFrame - 22), fps, config: { damping: 14, stiffness: 105 } });
  const legOpacity = interpolate(localFrame, [45, 75], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '100%',
        gap: 16,
      }}
    >
      <div
        style={{
          fontSize: 24,
          fontWeight: 900,
          color: COLORS.blue,
          textAlign: 'center',
          background: '#EFF6FF',
          border: '2px solid #BFDBFE',
          padding: '10px 28px',
          borderRadius: 16,
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        QUY TẮC & CÔNG THỨC TÍNH CHU VI HÌNH TRÒN
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'stretch',
          justifyContent: 'center',
          gap: 32,
          width: '100%',
          flex: 1,
        }}
      >
        {/* Formula 1: d */}
        <div
          style={{
            transform: `scale(${c1})`,
            flex: 1,
            maxWidth: 480,
            background: '#EFF6FF',
            border: '3px solid #93C5FD',
            borderRadius: 24,
            padding: '24px 28px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 900, color: COLORS.blue }}>
            1. KHI BIẾT ĐƯỜNG KÍNH d
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.navy, lineHeight: 1.45 }}>
            Lấy số <strong style={{ color: COLORS.rose }}>3,14</strong> nhân với{' '}
            <strong style={{ color: COLORS.blue }}>đường kính d</strong>.
          </div>
          <div
            style={{
              background: '#FFFFFF',
              border: `3px solid ${COLORS.blue}`,
              borderRadius: 20,
              padding: '16px 34px',
              fontSize: 40,
              fontWeight: 900,
              color: COLORS.blue,
            }}
          >
            C = 3,14 × d
          </div>
        </div>

        {/* Formula 2: r */}
        <div
          style={{
            transform: `scale(${c2})`,
            flex: 1,
            maxWidth: 480,
            background: '#ECFDF5',
            border: '3px solid #6EE7B7',
            borderRadius: 24,
            padding: '24px 28px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 900, color: '#047857' }}>
            2. KHI BIẾT BÁN KÍNH r
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.navy, lineHeight: 1.45 }}>
            Lấy số <strong style={{ color: COLORS.rose }}>3,14</strong> nhân với{' '}
            <strong style={{ color: '#047857' }}>bán kính r</strong> rồi nhân với{' '}
            <strong style={{ color: '#047857' }}>2</strong>.
          </div>
          <div
            style={{
              background: '#FFFFFF',
              border: '3px solid #10B981',
              borderRadius: 20,
              padding: '16px 30px',
              fontSize: 38,
              fontWeight: 900,
              color: '#047857',
            }}
          >
            C = 3,14 × r × 2
          </div>
        </div>
      </div>

      <div
        style={{
          opacity: legOpacity,
          background: '#F8FAFC',
          border: '2px solid #CBD5E1',
          borderRadius: 16,
          padding: '10px 28px',
          fontSize: 20,
          fontWeight: 800,
          color: COLORS.navy,
          textAlign: 'center',
        }}
      >
        • <strong>C</strong> là chu vi hình tròn &nbsp;&nbsp;• <strong>d</strong> là đường kính &nbsp;&nbsp;• <strong>r</strong> là bán kính (d = r × 2)
      </div>
    </div>
  );
};

const ExamplesScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const localFrame = Math.max(0, frame - 585);
  const ex1 = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 105 } });
  const ex2 = spring({ frame: Math.max(0, localFrame - 30), fps, config: { damping: 14, stiffness: 105 } });
  const solOpacity = interpolate(localFrame, [45, 75], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '100%',
        gap: 14,
      }}
    >
      <div
        style={{
          fontSize: 24,
          fontWeight: 900,
          color: '#047857',
          textAlign: 'center',
          background: '#ECFDF5',
          border: '2px solid #6EE7B7',
          padding: '10px 28px',
          borderRadius: 16,
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        VÍ DỤ ÁP DỤNG (SGK • TIẾT 65)
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'stretch',
          justifyContent: 'center',
          gap: 32,
          width: '100%',
          flex: 1,
        }}
      >
        {/* Example 1 */}
        <div
          style={{
            transform: `scale(${ex1})`,
            flex: 1,
            maxWidth: 490,
            background: '#FFFBEB',
            border: '3px solid #FCD34D',
            borderRadius: 24,
            padding: '18px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontSize: 21, fontWeight: 900, color: '#B45309' }}>
            VÍ DỤ 1 • BIẾT ĐƯỜNG KÍNH d = 2 dm
          </div>
          <svg width="160" height="120" viewBox="0 0 160 120">
            <circle cx="80" cy="60" r="46" fill="#FDE68A" stroke="#D97706" strokeWidth="3.5" />
            <line x1="34" y1="60" x2="126" y2="60" stroke={COLORS.blue} strokeWidth="3" />
            <text x="80" y="50" fontSize="18" fontWeight="900" fill={COLORS.blue} textAnchor="middle">
              d = 2 dm
            </text>
          </svg>
          <div
            style={{
              opacity: solOpacity,
              width: '100%',
              background: '#FFFFFF',
              border: '2px solid #F59E0B',
              borderRadius: 16,
              padding: '12px 18px',
              textAlign: 'center',
              fontSize: 24,
              fontWeight: 900,
              color: COLORS.navy,
            }}
          >
            C = 3,14 × 2 = <span style={{ color: '#059669' }}>6,28 (dm)</span>
          </div>
        </div>

        {/* Example 2 */}
        <div
          style={{
            transform: `scale(${ex2})`,
            flex: 1,
            maxWidth: 490,
            background: '#F0F9FF',
            border: '3px solid #7DD3FC',
            borderRadius: 24,
            padding: '18px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontSize: 21, fontWeight: 900, color: '#0369A1' }}>
            VÍ DỤ 2 • BIẾT BÁN KÍNH r = 5 m
          </div>
          <svg width="160" height="120" viewBox="0 0 160 120">
            <circle cx="80" cy="60" r="46" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3.5" />
            <line x1="80" y1="60" x2="126" y2="60" stroke={COLORS.rose} strokeWidth="3" />
            <circle cx="80" cy="60" r="4" fill={COLORS.rose} />
            <text x="103" y="50" fontSize="18" fontWeight="900" fill={COLORS.rose} textAnchor="middle">
              r = 5 m
            </text>
          </svg>
          <div
            style={{
              opacity: solOpacity,
              width: '100%',
              background: '#FFFFFF',
              border: '2px solid #0284C7',
              borderRadius: 16,
              padding: '12px 18px',
              textAlign: 'center',
              fontSize: 24,
              fontWeight: 900,
              color: COLORS.navy,
            }}
          >
            C = 3,14 × 5 × 2 = <span style={{ color: '#059669' }}>31,4 (m)</span>
          </div>
        </div>
      </div>

      <div
        style={{
          background: '#EEF2FF',
          border: '2px solid #A5B4FC',
          borderRadius: 16,
          padding: '10px 28px',
          fontSize: 20,
          fontWeight: 800,
          color: COLORS.primary,
          textAlign: 'center',
        }}
      >
        🌟 Nhớ áp dụng đúng công thức theo đường kính d hoặc bán kính r em nhé!
      </div>
    </div>
  );
};
