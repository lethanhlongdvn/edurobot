import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { EduRobotFrame } from '../components/EduRobotFrame';
import { COLORS } from '../theme';

export const drawTrapezoidSchema = z.object({
  lessonTitle: z.string(),
  week: z.string(),
  period: z.string(),
});

export type DrawTrapezoidProps = z.infer<typeof drawTrapezoidSchema>;

export const DrawTrapezoidLesson: React.FC<DrawTrapezoidProps> = ({
  lessonTitle,
  week,
  period,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stepLabel =
    frame < 135
      ? '1. Đặt vấn đề'
      : frame < 360
        ? '2. Vẽ hai cạnh đáy song song'
        : frame < 555
          ? '3. Nối hai cạnh bên'
          : '4. Mẹo vẽ linh hoạt';

  return (
    <EduRobotFrame
      badge={`Toán 5 • Tuần ${week} • Tiết ${period}`}
      title={lessonTitle}
      stepLabel={stepLabel}
    >
      {frame < 135 && <IntroScene frame={frame} fps={fps} />}
      {frame >= 135 && frame < 555 && <DrawingStepsScene frame={frame} fps={fps} />}
      {frame >= 555 && <FlexibleTipsScene frame={frame} fps={fps} />}
    </EduRobotFrame>
  );
};

const IntroScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const titleScale = spring({ frame, fps, config: { damping: 14, stiffness: 110 } });
  const cardOpacity = interpolate(frame, [18, 42], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bubbleOpacity = interpolate(frame, [52, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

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
          BÀI 26 • HÌNH HỌC LỚP 5
        </div>
        <div style={{ fontSize: 40, fontWeight: 900, color: COLORS.navy, lineHeight: 1.2 }}>
          VẼ HÌNH THANG TRÊN GIẤY KẺ Ô VUÔNG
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
          padding: '22px 36px',
          maxWidth: 980,
        }}
      >
        {/* Mini stilt-house ladder made of stacked trapezoids */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          <svg width="240" height="142" viewBox="0 0 240 146">
            <line x1="78" y1="8" x2="36" y2="140" stroke="#92400E" strokeWidth="7" strokeLinecap="round" />
            <line x1="162" y1="8" x2="204" y2="140" stroke="#92400E" strokeWidth="7" strokeLinecap="round" />
            <polygon points="72,24 168,24 179,58 61,58" fill="#38BDF8" fillOpacity="0.82" stroke="#0284C7" strokeWidth="3" />
            <polygon points="61,58 179,58 190,94 50,94" fill="#FEF08A" fillOpacity="0.9" stroke="#CA8A04" strokeWidth="3" />
            <polygon points="50,94 190,94 201,130 39,130" fill="#86EFAC" fillOpacity="0.85" stroke="#16A34A" strokeWidth="3" />
          </svg>
          <div style={{ fontSize: 16, fontWeight: 800, color: COLORS.navy, whiteSpace: 'nowrap' }}>
            Chiếc thang ghép từ các hình thang
          </div>
        </div>

        <div style={{ textAlign: 'left', flex: 1 }}>
          <div style={{ fontSize: 26, fontWeight: 800, color: COLORS.navy, lineHeight: 1.45 }}>
            Làm thế nào để vẽ một{' '}
            <span style={{ color: COLORS.blue }}>hình thang ABCD</span> thật chính xác trên{' '}
            <span style={{ color: COLORS.emerald }}>giấy kẻ ô vuông</span>?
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
            Rô-bốt gợi ý: Chỉ cần thực hiện đúng 3 bước vẽ trên đường kẻ ô vuông nhé!
          </div>
        </div>
      </div>
    </div>
  );
};

const PencilTip: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    <polygon points="0,0 14,-24 24,-14" fill="#F97316" stroke="#9A3412" strokeWidth="2" />
    <polygon points="0,0 5,-9 9,-5" fill="#1E1B4B" />
    <circle cx="0" cy="0" r="4" fill="#F97316" />
  </g>
);

const DrawingStepsScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  // Grid 11 cols x 7 rows, cell = 45px, x0 = 302.5, y0 = 18
  // A(437.5, 63), B(662.5, 63), D(392.5, 243), C(752.5, 243)
  const cell = 45;
  const x0 = 302.5;
  const y0 = 18;
  const cols = 11;
  const rows = 7;

  const Ax = 437.5;
  const Ay = 63;
  const Bx = 662.5;
  const By = 63;
  const Dx = 392.5;
  const Dy = 243;
  const Cx = 752.5;
  const Cy = 243;

  const abDraw = interpolate(frame, [150, 230], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const dcDraw = interpolate(frame, [250, 335], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const adDraw = interpolate(frame, [370, 420], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bcDraw = interpolate(frame, [420, 470], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fillOpacity = interpolate(frame, [470, 515], [0, 0.72], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sideLabelOpacity = interpolate(frame, [475, 510], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const guidePulse = spring({
    frame: Math.max(0, frame - 320),
    fps,
    config: { damping: 16, stiffness: 100 },
  });

  const caption =
    frame < 245
      ? 'Bước 1: Vẽ đoạn thẳng AB (5 ô) trên một đường kẻ ngang của lưới ô vuông.'
      : frame < 360
        ? 'Bước 2: Vẽ đoạn thẳng DC (8 ô) song song với AB trên đường kẻ ngang phía dưới.'
        : frame < 465
          ? 'Bước 3: Dùng thước nối đầu mút A với D và nối B với C.'
          : 'Hoàn thành hình thang ABCD có hai cạnh đáy AB song song DC!';

  let pencilPos: { x: number; y: number } | null = null;
  if (abDraw > 0 && abDraw < 1) {
    pencilPos = { x: Ax + (Bx - Ax) * abDraw, y: Ay };
  } else if (dcDraw > 0 && dcDraw < 1) {
    pencilPos = { x: Dx + (Cx - Dx) * dcDraw, y: Dy };
  } else if (adDraw > 0 && adDraw < 1) {
    pencilPos = { x: Ax + (Dx - Ax) * adDraw, y: Ay + (Dy - Ay) * adDraw };
  } else if (bcDraw > 0 && bcDraw < 1) {
    pencilPos = { x: Bx + (Cx - Bx) * bcDraw, y: By + (Cy - By) * bcDraw };
  }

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

      <svg width="1100" height="350" viewBox="0 0 1100 350" style={{ overflow: 'visible' }}>
        {/* Grid */}
        <rect
          x={x0}
          y={y0}
          width={cols * cell}
          height={rows * cell}
          fill="#FFFFFF"
          stroke="#94A3B8"
          strokeWidth="2"
        />
        {Array.from({ length: cols - 1 }).map((_, idx) => {
          const gx = x0 + (idx + 1) * cell;
          return (
            <line
              key={`vx-${idx}`}
              x1={gx}
              y1={y0}
              x2={gx}
              y2={y0 + rows * cell}
              stroke="#CBD5E1"
              strokeWidth="1.5"
            />
          );
        })}
        {Array.from({ length: rows - 1 }).map((_, idx) => {
          const gy = y0 + (idx + 1) * cell;
          return (
            <line
              key={`hy-${idx}`}
              x1={x0}
              y1={gy}
              x2={x0 + cols * cell}
              y2={gy}
              stroke="#CBD5E1"
              strokeWidth="1.5"
            />
          );
        })}

        {/* Completed Trapezoid Fill */}
        {fillOpacity > 0.02 && (
          <polygon
            points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy} ${Dx},${Dy}`}
            fill="#DCFCE7"
            fillOpacity={fillOpacity}
          />
        )}

        {/* Parallel dashed guide extensions for AB and DC */}
        {dcDraw > 0.9 && (
          <g opacity={guidePulse}>
            <line x1={Ax - 65} y1={Ay} x2={Ax} y2={Ay} stroke={COLORS.blue} strokeWidth="2.5" strokeDasharray="6 5" />
            <line x1={Bx} y1={By} x2={Bx + 65} y2={By} stroke={COLORS.blue} strokeWidth="2.5" strokeDasharray="6 5" />
            <line x1={Dx - 65} y1={Dy} x2={Dx} y2={Dy} stroke={COLORS.blue} strokeWidth="2.5" strokeDasharray="6 5" />
            <line x1={Cx} y1={Cy} x2={Cx + 65} y2={Cy} stroke={COLORS.blue} strokeWidth="2.5" strokeDasharray="6 5" />
          </g>
        )}

        {/* Step 1: Base AB */}
        {abDraw > 0 && (
          <>
            <line
              x1={Ax}
              y1={Ay}
              x2={Ax + (Bx - Ax) * abDraw}
              y2={Ay}
              stroke={fillOpacity > 0.5 ? '#16A34A' : COLORS.blue}
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx={Ax} cy={Ay} r="5.5" fill={COLORS.navy} />
            <text x="418" y="52" fontSize="22" fontWeight="900" fill={COLORS.navy}>
              A
            </text>
            {abDraw > 0.92 && (
              <>
                <circle cx={Bx} cy={By} r="5.5" fill={COLORS.navy} />
                <text x="670" y="52" fontSize="22" fontWeight="900" fill={COLORS.navy}>
                  B
                </text>
                <text x="550" y="45" fontSize="19" fontWeight="900" fill={COLORS.blue} textAnchor="middle">
                  Đáy AB (5 ô)
                </text>
              </>
            )}
          </>
        )}

        {/* Step 2: Base DC */}
        {dcDraw > 0 && (
          <>
            <line
              x1={Dx}
              y1={Dy}
              x2={Dx + (Cx - Dx) * dcDraw}
              y2={Dy}
              stroke={fillOpacity > 0.5 ? '#16A34A' : COLORS.blue}
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx={Dx} cy={Dy} r="5.5" fill={COLORS.navy} />
            <text x="368" y="266" fontSize="22" fontWeight="900" fill={COLORS.navy}>
              D
            </text>
            {dcDraw > 0.92 && (
              <>
                <circle cx={Cx} cy={Cy} r="5.5" fill={COLORS.navy} />
                <text x="760" y="266" fontSize="22" fontWeight="900" fill={COLORS.navy}>
                  C
                </text>
                {/* Parallel chevrons >> */}
                <polyline points="544,57 553,63 544,69" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
                <polyline points="553,57 562,63 553,69" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
                <polyline points="564,237 573,243 564,249" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
                <polyline points="573,237 582,243 573,249" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
                <text x="572.5" y="278" fontSize="20" fontWeight="900" fill={COLORS.blue} textAnchor="middle">
                  Đáy DC (8 ô) • AB song song DC
                </text>
              </>
            )}
          </>
        )}

        {/* Step 3: Sides AD and BC */}
        {adDraw > 0 && (
          <line
            x1={Ax}
            y1={Ay}
            x2={Ax + (Dx - Ax) * adDraw}
            y2={Ay + (Dy - Ay) * adDraw}
            stroke="#16A34A"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        )}
        {bcDraw > 0 && (
          <line
            x1={Bx}
            y1={By}
            x2={Bx + (Cx - Bx) * bcDraw}
            y2={By + (Cy - By) * bcDraw}
            stroke="#16A34A"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        )}

        {/* Side Labels */}
        {sideLabelOpacity > 0.05 && (
          <g opacity={sideLabelOpacity}>
            <text x="335" y="158" fontSize="19" fontWeight="900" fill="#15803D" textAnchor="middle">
              Cạnh bên AD
            </text>
            <text x="778" y="158" fontSize="19" fontWeight="900" fill="#15803D" textAnchor="middle">
              Cạnh bên BC
            </text>
          </g>
        )}

        {/* Animated Pencil */}
        {pencilPos && <PencilTip x={pencilPos.x} y={pencilPos.y} />}
      </svg>

      <div
        style={{
          background: frame < 360 ? '#FFF7ED' : '#ECFDF5',
          border: `2px solid ${frame < 360 ? '#FDBA74' : '#6EE7B7'}`,
          borderRadius: 16,
          padding: '10px 26px',
          fontSize: 21,
          fontWeight: 800,
          color: frame < 360 ? '#9A3412' : '#065F46',
          textAlign: 'center',
        }}
      >
        {frame < 360
          ? 'Lưu ý: Hai đáy AB và DC phải nằm trên hai đường kẻ song song của lưới ô vuông!'
          : '3 bước vẽ hình thang: ① Vẽ đáy AB → ② Vẽ đáy DC // AB → ③ Nối AD và BC!'}
      </div>
    </div>
  );
};

const MiniGrid: React.FC<{
  width: number;
  height: number;
  cell: number;
  cols: number;
  rows: number;
}> = ({ width, height, cell, cols, rows }) => (
  <>
    <rect x="0" y="0" width={width} height={height} fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
    {Array.from({ length: cols - 1 }).map((_, idx) => (
      <line
        key={`mvx-${idx}`}
        x1={(idx + 1) * cell}
        y1={0}
        x2={(idx + 1) * cell}
        y2={height}
        stroke="#E2E8F0"
        strokeWidth="1.5"
      />
    ))}
    {Array.from({ length: rows - 1 }).map((_, idx) => (
      <line
        key={`mhy-${idx}`}
        x1={0}
        y1={(idx + 1) * cell}
        x2={width}
        y2={(idx + 1) * cell}
        stroke="#E2E8F0"
        strokeWidth="1.5"
      />
    ))}
  </>
);

const FlexibleTipsScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const localFrame = Math.max(0, frame - 555);
  const card1Scale = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 100 } });
  const card2Scale = spring({
    frame: Math.max(0, localFrame - 22),
    fps,
    config: { damping: 14, stiffness: 100 },
  });
  const pillOpacity = interpolate(localFrame, [45, 75], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cell = 36;
  const cols = 7;
  const rows = 6;
  const gw = cols * cell;
  const gh = rows * cell;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '100%',
        gap: 12,
      }}
    >
      <div
        style={{
          fontSize: 22,
          fontWeight: 900,
          color: COLORS.primary,
          textAlign: 'center',
          background: '#EEF2FF',
          border: '2px solid #C7D2FE',
          padding: '10px 28px',
          borderRadius: 16,
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        MỞ RỘNG: HAI ĐÁY SONG SONG CÓ THỂ ĐẶT THEO NHIỀU HƯỚNG!
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 44,
          width: '100%',
          flex: 1,
        }}
      >
        {/* Card 1: Horizontal bases */}
        <div
          style={{
            transform: `scale(${card1Scale})`,
            background: '#F8FAFC',
            border: '2.5px solid #93C5FD',
            borderRadius: 24,
            padding: '16px 28px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div style={{ fontSize: 20, fontWeight: 900, color: COLORS.blue }}>
            1. Hai đáy nằm ngang (//)
          </div>
          <svg width={gw} height={gh} viewBox={`0 0 ${gw} ${gh}`}>
            <MiniGrid width={gw} height={gh} cell={cell} cols={cols} rows={rows} />
            <polygon
              points={`${2 * cell},${1 * cell} ${5 * cell},${1 * cell} ${6 * cell},${4 * cell} ${1 * cell},${4 * cell}`}
              fill="#DBEAFE"
              fillOpacity="0.85"
              stroke="#16A34A"
              strokeWidth="3"
            />
            <line x1={2 * cell} y1={1 * cell} x2={5 * cell} y2={1 * cell} stroke={COLORS.blue} strokeWidth="5" />
            <line x1={1 * cell} y1={4 * cell} x2={6 * cell} y2={4 * cell} stroke={COLORS.blue} strokeWidth="5" />
          </svg>
        </div>

        {/* Card 2: Slanted parallel bases */}
        <div
          style={{
            transform: `scale(${card2Scale})`,
            background: '#F8FAFC',
            border: '2.5px solid #6EE7B7',
            borderRadius: 24,
            padding: '16px 28px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div style={{ fontSize: 20, fontWeight: 900, color: '#059669' }}>
            2. Hai đáy nằm nghiêng (//)
          </div>
          <svg width={gw} height={gh} viewBox={`0 0 ${gw} ${gh}`}>
            <MiniGrid width={gw} height={gh} cell={cell} cols={cols} rows={rows} />
            {/* Slanted parallel bases: (1,3)->(3,1) and (2,5)->(5,2), both slope -1 */}
            <polygon
              points={`${1 * cell},${3 * cell} ${3 * cell},${1 * cell} ${5 * cell},${2 * cell} ${2 * cell},${5 * cell}`}
              fill="#DCFCE7"
              fillOpacity="0.85"
              stroke="#16A34A"
              strokeWidth="3"
            />
            <line x1={1 * cell} y1={3 * cell} x2={3 * cell} y2={1 * cell} stroke={COLORS.blue} strokeWidth="5" />
            <line x1={2 * cell} y1={5 * cell} x2={5 * cell} y2={2 * cell} stroke={COLORS.blue} strokeWidth="5" />
          </svg>
        </div>
      </div>

      <div
        style={{
          opacity: pillOpacity,
          background: '#ECFDF5',
          border: '2px solid #6EE7B7',
          borderRadius: 16,
          padding: '10px 28px',
          fontSize: 21,
          fontWeight: 800,
          color: '#065F46',
          textAlign: 'center',
        }}
      >
        💡 Miễn là có một cặp cạnh đối diện song song (ngang, dọc hay nghiêng) thì đó đều là hình thang!
      </div>
    </div>
  );
};
