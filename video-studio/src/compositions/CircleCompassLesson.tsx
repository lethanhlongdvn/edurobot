import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { EduRobotFrame } from '../components/EduRobotFrame';
import { COLORS } from '../theme';

export const circleCompassSchema = z.object({
  lessonTitle: z.string(),
  week: z.string(),
  period: z.string(),
  radiusCm: z.number().positive(),
});

export type CircleCompassProps = z.infer<typeof circleCompassSchema>;

export const CircleCompassLesson: React.FC<CircleCompassProps> = ({
  lessonTitle,
  week,
  period,
  radiusCm,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stepLabel =
    frame < 195
      ? '1. Đường tròn & Hình tròn'
      : frame < 405
        ? '2. Tâm, bán kính, đường kính'
        : frame < 585
          ? '3. Đo bán kính & Đặt tâm O'
          : '4. Quay com-pa vẽ đường tròn';

  return (
    <EduRobotFrame
      badge={`Toán 5 • Tuần ${week} • Tiết ${period}`}
      title={lessonTitle}
      stepLabel={stepLabel}
    >
      {frame < 195 && <CircleVsDiskScene frame={frame} fps={fps} />}
      {frame >= 195 && frame < 405 && <ElementsScene frame={frame} fps={fps} />}
      {frame >= 405 && frame < 585 && <CompassMeasureScene frame={frame} fps={fps} radiusCm={radiusCm} />}
      {frame >= 585 && <CompassDrawScene frame={frame} fps={fps} radiusCm={radiusCm} />}
    </EduRobotFrame>
  );
};

const CompassGraphic: React.FC<{
  needleX: number;
  needleY: number;
  pencilX: number;
  pencilY: number;
  hingeYOffset?: number;
}> = ({ needleX, needleY, pencilX, pencilY, hingeYOffset = 155 }) => {
  const hx = (needleX + pencilX) / 2;
  const hy = Math.min(needleY, pencilY) - hingeYOffset;

  return (
    <g>
      {/* Crossbar adjustment screw */}
      <line
        x1={(hx + needleX) / 2}
        y1={(hy + needleY) / 2}
        x2={(hx + pencilX) / 2}
        y2={(hy + pencilY) / 2}
        stroke="#0284C7"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <rect x={hx - 4} y={(hy + Math.min(needleY, pencilY)) / 2 - 8} width="8" height="16" rx="3" fill="#0284C7" />

      {/* Left leg (Needle) */}
      <line x1={hx} y1={hy} x2={needleX} y2={needleY - 12} stroke="#0EA5E9" strokeWidth="11" strokeLinecap="round" />
      <polygon
        points={`${needleX - 3},${needleY - 14} ${needleX + 3},${needleY - 14} ${needleX},${needleY}`}
        fill="#475569"
      />

      {/* Right leg (Pencil) */}
      <line x1={hx} y1={hy} x2={pencilX} y2={pencilY - 16} stroke="#0EA5E9" strokeWidth="11" strokeLinecap="round" />
      <rect x={pencilX - 7} y={pencilY - 40} width="14" height="26" rx="5" fill="#FB923C" stroke="#C2410C" strokeWidth="2" />
      <polygon
        points={`${pencilX - 3},${pencilY - 14} ${pencilX + 3},${pencilY - 14} ${pencilX},${pencilY}`}
        fill="#1E293B"
      />

      {/* Hinge & top handle knob */}
      <rect x={hx - 5} y={hy - 34} width="10" height="22" rx="5" fill="#0EA5E9" />
      <circle cx={hx} cy={hy} r="17" fill="#0EA5E9" stroke="#0284C7" strokeWidth="3" />
      <circle cx={hx} cy={hy} r="7" fill="#FFFFFF" />
    </g>
  );
};

const CircleVsDiskScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const card1Scale = spring({ frame, fps, config: { damping: 14, stiffness: 105 } });
  const card2Scale = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: { damping: 14, stiffness: 105 },
  });

  const drawProg = interpolate(frame, [22, 105], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fillRadius = interpolate(frame, [78, 145], [0, 72], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const r = 74;
  const cx = 130;
  const cy = 105;
  const circ = 2 * Math.PI * r;
  const angle = drawProg * 2 * Math.PI;
  const dotX = cx + r * Math.cos(angle);
  const dotY = cy + r * Math.sin(angle);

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
        BÀI 27 • PHÂN BIỆT ĐƯỜNG TRÒN VÀ HÌNH TRÒN
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'stretch',
          justifyContent: 'center',
          gap: 36,
          width: '100%',
          flex: 1,
        }}
      >
        {/* Card 1: Đường tròn */}
        <div
          style={{
            transform: `scale(${card1Scale})`,
            flex: 1,
            maxWidth: 460,
            background: '#F8FAFC',
            border: '3px solid #93C5FD',
            borderRadius: 24,
            padding: '18px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 25, fontWeight: 900, color: COLORS.blue }}>ĐƯỜNG TRÒN</div>
          <svg width="260" height="210" viewBox="0 0 260 210">
            <circle cx={cx} cy={cy} r={r} fill="none" stroke="#E2E8F0" strokeWidth="3" strokeDasharray="6 6" />
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke={COLORS.blue}
              strokeWidth="5.5"
              strokeDasharray={circ}
              strokeDashoffset={circ * (1 - drawProg)}
              strokeLinecap="round"
            />
            {drawProg > 0.02 && drawProg < 0.99 && (
              <circle cx={dotX} cy={dotY} r="7" fill={COLORS.orange} stroke="#FFFFFF" strokeWidth="2" />
            )}
          </svg>
          <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.navy, lineHeight: 1.4 }}>
            Chỉ là <span style={{ color: COLORS.blue }}>đường viền bên ngoài</span> do đầu com-pa vạch ra.
          </div>
        </div>

        {/* Card 2: Hình tròn */}
        <div
          style={{
            transform: `scale(${card2Scale})`,
            flex: 1,
            maxWidth: 460,
            background: '#FFFBEB',
            border: '3px solid #FCD34D',
            borderRadius: 24,
            padding: '18px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 25, fontWeight: 900, color: '#B45309' }}>HÌNH TRÒN</div>
          <svg width="260" height="210" viewBox="0 0 260 210">
            <circle cx={cx} cy={cy} r={fillRadius} fill="#FDE68A" />
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke="#D97706"
              strokeWidth="5.5"
              strokeDasharray={circ}
              strokeDashoffset={circ * (1 - drawProg)}
              strokeLinecap="round"
            />
          </svg>
          <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.navy, lineHeight: 1.4 }}>
            Gồm <span style={{ color: '#B45309' }}>đường tròn</span> và toàn bộ <span style={{ color: '#B45309' }}>phần mặt phẳng bên trong</span>.
          </div>
        </div>
      </div>
    </div>
  );
};

const ElementsScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const radProg = interpolate(frame, [225, 280], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const diaProg = interpolate(frame, [285, 345], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const formulaPop = spring({
    frame: Math.max(0, frame - 335),
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const cx = 215;
  const cy = 170;
  const R = 126;
  const cEnd = { x: cx + R * Math.cos(-Math.PI / 4), y: cy + R * Math.sin(-Math.PI / 4) };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 28,
        height: '100%',
        padding: '0 8px',
      }}
    >
      {/* Left circle diagram */}
      <div
        style={{
          background: '#F8FAFC',
          border: '2.5px solid #BFDBFE',
          borderRadius: 24,
          padding: '12px 16px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <svg width="430" height="340" viewBox="0 0 430 340">
          <circle cx={cx} cy={cy} r={R} fill="#EFF6FF" fillOpacity="0.45" stroke={COLORS.blue} strokeWidth="4" />

          {/* Diameter AB */}
          {diaProg > 0 && (
            <>
              <line
                x1={cx - R * diaProg}
                y1={cy}
                x2={cx + R * diaProg}
                y2={cy}
                stroke="#F59E0B"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              {diaProg > 0.9 && (
                <>
                  <circle cx={cx - R} cy={cy} r="5.5" fill="#D97706" />
                  <circle cx={cx + R} cy={cy} r="5.5" fill="#D97706" />
                  <text x="64" y="177" fontSize="22" fontWeight="900" fill="#B45309">
                    A
                  </text>
                  <text x="352" y="177" fontSize="22" fontWeight="900" fill="#B45309">
                    B
                  </text>
                  <text x={cx} y="206" fontSize="19" fontWeight="900" fill="#B45309" textAnchor="middle">
                    Đường kính d = OA + OB
                  </text>
                </>
              )}
            </>
          )}

          {/* Radius OC */}
          {radProg > 0 && (
            <>
              <line
                x1={cx}
                y1={cy}
                x2={cx + (cEnd.x - cx) * radProg}
                y2={cy + (cEnd.y - cy) * radProg}
                stroke={COLORS.emerald}
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              {radProg > 0.9 && (
                <>
                  <circle cx={cEnd.x} cy={cEnd.y} r="5.5" fill={COLORS.emerald} />
                  <text x="312" y="75" fontSize="22" fontWeight="900" fill="#047857">
                    C
                  </text>
                  <text x="292" y="142" fontSize="19" fontWeight="900" fill="#047857">
                    Bán kính r
                  </text>
                </>
              )}
            </>
          )}

          {/* Center O */}
          <circle cx={cx} cy={cy} r="6.5" fill={COLORS.rose} />
          <text x="200" y="155" fontSize="23" fontWeight="900" fill={COLORS.rose}>
            O
          </text>
        </svg>
      </div>

      {/* Right explanation */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          background: '#FFFFFF',
          border: '2px solid #E2E8F0',
          borderRadius: 24,
          padding: '22px 26px',
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 900, color: COLORS.blue }}>
          CÁC THÀNH PHẦN CƠ BẢN:
        </div>

        <div style={{ fontSize: 20, fontWeight: 700, color: COLORS.navy, lineHeight: 1.45 }}>
          • <strong style={{ color: COLORS.rose }}>Tâm O:</strong> Điểm nằm chính giữa hình tròn.
        </div>
        <div style={{ fontSize: 20, fontWeight: 700, color: COLORS.navy, lineHeight: 1.45 }}>
          • <strong style={{ color: '#047857' }}>Bán kính OC (r):</strong> Đoạn nối tâm O với điểm C trên đường tròn.
        </div>
        <div style={{ fontSize: 20, fontWeight: 700, color: COLORS.navy, lineHeight: 1.45 }}>
          • <strong style={{ color: '#B45309' }}>Đường kính AB (d):</strong> Đoạn đi qua tâm O nối 2 điểm trên đường tròn.
        </div>

        <div
          style={{
            transform: `scale(${formulaPop})`,
            marginTop: 4,
            background: '#EFF6FF',
            border: `2.5px solid ${COLORS.blue}`,
            borderRadius: 16,
            padding: '12px 18px',
            fontSize: 23,
            fontWeight: 900,
            color: COLORS.blue,
            textAlign: 'center',
          }}
        >
          d = 2 × r &nbsp;(Đường kính gấp đôi bán kính)
        </div>
      </div>
    </div>
  );
};

const CompassMeasureScene: React.FC<{ frame: number; fps: number; radiusCm: number }> = ({
  frame,
  fps,
  radiusCm,
}) => {
  const isStep2 = frame >= 505;
  const spreadProg = spring({
    frame: Math.max(0, frame - 420),
    fps,
    config: { damping: 16, stiffness: 85 },
  });
  const tipX = interpolate(spreadProg, [0, 1], [365, 510]);
  const ringPulse = 1 + 0.12 * Math.sin((frame - 505) * 0.2);

  const caption = !isStep2
    ? `Bước 1: Mở hai chân com-pa trên thước kẻ đúng bằng bán kính ${radiusCm} cm.`
    : 'Bước 2: Đặt đầu kim nhọn cố định tại điểm O (tâm đường tròn).';

  const cmMarks = [0, 1, 2, 3, 4, 5];
  const rulerStart = 290;
  const pxPerCm = 110;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '100%',
        gap: 10,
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

      <svg width="1100" height="330" viewBox="0 0 1100 330" style={{ overflow: 'visible' }}>
        {!isStep2 ? (
          <>
            {/* Ruler matching kpb.png */}
            <rect x="240" y="235" width="620" height="70" rx="8" fill="#6366F1" stroke="#4338CA" strokeWidth="2.5" />
            {cmMarks.map((cm) => {
              const mx = rulerStart + cm * pxPerCm;
              return (
                <g key={`cm-${cm}`}>
                  <line x1={mx} y1="235" x2={mx} y2="262" stroke="#FFFFFF" strokeWidth="2.5" />
                  <text x={mx} y="287" fontSize="20" fontWeight="900" fill="#FFFFFF" textAnchor="middle">
                    {cm === 0 ? '0 cm' : cm}
                  </text>
                  {cm < 5 &&
                    [1, 2, 3, 4, 5, 6, 7, 8, 9].map((mm) => {
                      const subX = mx + mm * (pxPerCm / 10);
                      const tickH = mm === 5 ? 18 : 11;
                      return (
                        <line
                          key={`mm-${cm}-${mm}`}
                          x1={subX}
                          y1="235"
                          x2={subX}
                          y2={235 + tickH}
                          stroke="#E0E7FF"
                          strokeWidth="1.5"
                        />
                      );
                    })}
                </g>
              );
            })}

            {/* Compass opening from 0 cm (290) to tipX (510 = 2 cm) */}
            <CompassGraphic needleX={290} needleY={235} pencilX={tipX} pencilY={235} hingeYOffset={155} />

            {/* Dimension callout on the right */}
            {spreadProg > 0.7 && (
              <g>
                <line x1="290" y1="214" x2="510" y2="214" stroke={COLORS.rose} strokeWidth="3.5" />
                <line x1="290" y1="205" x2="290" y2="223" stroke={COLORS.rose} strokeWidth="3" />
                <line x1="510" y1="205" x2="510" y2="223" stroke={COLORS.rose} strokeWidth="3" />
                <rect x="610" y="102" width="320" height="58" rx="14" fill="#FFF1F2" stroke="#FDA4AF" strokeWidth="2.5" />
                <text x="770" y="138" fontSize="22" fontWeight="900" fill={COLORS.rose} textAnchor="middle">
                  Độ mở = {radiusCm} cm (bán kính r)
                </text>
              </g>
            )}
          </>
        ) : (
          <>
            {/* Paper surface */}
            <rect x="220" y="165" width="660" height="145" rx="22" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
            <circle cx="560" cy="235" r={16 * ringPulse} fill="#FFE4E6" opacity="0.7" />
            <line x1="410" y1="235" x2="560" y2="235" stroke={COLORS.rose} strokeWidth="3" strokeDasharray="6 5" />
            <text x="485" y="220" fontSize="21" fontWeight="900" fill={COLORS.rose} textAnchor="middle">
              {radiusCm} cm
            </text>
            <circle cx="560" cy="235" r="6" fill={COLORS.rose} />
            <text x="576" y="254" fontSize="24" fontWeight="900" fill={COLORS.navy}>
              O
            </text>

            {/* Compass planted at O(560, 235) with pencil at (410, 235) */}
            <CompassGraphic needleX={560} needleY={235} pencilX={410} pencilY={235} hingeYOffset={155} />
          </>
        )}
      </svg>

      <div
        style={{
          background: '#FFF7ED',
          border: '2px solid #FDBA74',
          borderRadius: 16,
          padding: '10px 26px',
          fontSize: 21,
          fontWeight: 800,
          color: '#9A3412',
          textAlign: 'center',
        }}
      >
        {!isStep2
          ? 'Mẹo: Đặt mũi kim trùng đúng vạch 0 cm và đầu chì trùng đúng vạch 2 cm!'
          : 'Giữ cố định mũi kim tại tâm O và không làm thay đổi độ mở hai chân com-pa!'}
      </div>
    </div>
  );
};

const CompassDrawScene: React.FC<{ frame: number; fps: number; radiusCm: number }> = ({
  frame,
  fps,
  radiusCm,
}) => {
  const localFrame = Math.max(0, frame - 585);
  const drawProg = interpolate(frame, [600, 715], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const armOpacity = interpolate(frame, [720, 745], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const s1 = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 100 } });
  const s2 = spring({ frame: Math.max(0, localFrame - 25), fps, config: { damping: 14, stiffness: 100 } });
  const s3 = spring({ frame: Math.max(0, localFrame - 50), fps, config: { damping: 14, stiffness: 100 } });

  const cx = 215;
  const cy = 175;
  const R = 94;
  const circ = 2 * Math.PI * R;
  const angleRad = drawProg * 2 * Math.PI;
  const px = cx - R * Math.cos(angleRad);
  const py = cy - R * Math.sin(angleRad);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 28,
        height: '100%',
        padding: '0 8px',
      }}
    >
      {/* Left animated circle drawing */}
      <div
        style={{
          background: '#F0FDF4',
          border: '3px solid #86EFAC',
          borderRadius: 24,
          padding: '14px 18px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <svg width="430" height="315" viewBox="0 0 430 315">
          {/* Faint guide */}
          <circle cx={cx} cy={cy} r={R} fill="none" stroke="#DCFCE7" strokeWidth="3" strokeDasharray="5 5" />

          {/* Drawn Circle clockwise from 9-o'clock */}
          <circle
            cx={cx}
            cy={cy}
            r={R}
            fill="none"
            stroke="#1E293B"
            strokeWidth="4"
            strokeDasharray={circ}
            strokeDashoffset={circ * (1 - drawProg)}
            strokeLinecap="round"
            transform={`rotate(180 ${cx} ${cy})`}
          />

          {/* Radius line */}
          <line x1={cx - R} y1={cy} x2={cx} y2={cy} stroke={COLORS.rose} strokeWidth="3" />
          <text x={cx - R / 2} y={cy - 10} fontSize="20" fontWeight="900" fill={COLORS.rose} textAnchor="middle">
            {radiusCm} cm
          </text>

          {/* Rotating compass arm */}
          {armOpacity > 0.02 && (
            <g opacity={armOpacity}>
              <CompassGraphic needleX={cx} needleY={cy} pencilX={px} pencilY={py} hingeYOffset={84} />
            </g>
          )}

          {/* Center O */}
          <circle cx={cx} cy={cy} r="6" fill={COLORS.rose} />
          <text x={cx + 10} y={cy + 22} fontSize="22" fontWeight="900" fill={COLORS.navy}>
            O
          </text>
        </svg>
        <div style={{ fontSize: 19, fontWeight: 900, color: '#15803D' }}>
          Đường tròn tâm O, bán kính {radiusCm} cm
        </div>
      </div>

      {/* Right 3-step summary */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          background: '#F8FAFC',
          border: '2px solid #CBD5E1',
          borderRadius: 24,
          padding: '24px 28px',
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 900, color: COLORS.blue }}>
          3 BƯỚC VẼ ĐƯỜNG TRÒN BẰNG COM-PA:
        </div>

        <div
          style={{
            opacity: s1,
            background: '#FFFFFF',
            borderLeft: `5px solid ${COLORS.blue}`,
            borderRadius: 14,
            padding: '12px 18px',
            fontSize: 20,
            fontWeight: 800,
            color: COLORS.navy,
          }}
        >
          1. Mở hai chân com-pa trên thước đúng bằng bán kính ({radiusCm} cm).
        </div>

        <div
          style={{
            opacity: s2,
            background: '#FFFFFF',
            borderLeft: `5px solid ${COLORS.sky}`,
            borderRadius: 14,
            padding: '12px 18px',
            fontSize: 20,
            fontWeight: 800,
            color: COLORS.navy,
          }}
        >
          2. Đặt đầu kim nhọn cố định tại tâm O trên giấy.
        </div>

        <div
          style={{
            opacity: s3,
            background: '#ECFDF5',
            border: `2px solid ${COLORS.emerald}`,
            borderRadius: 16,
            padding: '12px 18px',
            fontSize: 20,
            fontWeight: 900,
            color: '#065F46',
          }}
        >
          3. Cầm núm xoay quay trọn 1 vòng 360° để vẽ đường tròn.
        </div>
      </div>
    </div>
  );
};
