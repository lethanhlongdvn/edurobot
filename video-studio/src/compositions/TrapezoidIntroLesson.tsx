import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { EduRobotFrame } from '../components/EduRobotFrame';
import { COLORS } from '../theme';

export const trapezoidIntroSchema = z.object({
  lessonTitle: z.string(),
  week: z.string(),
  period: z.string(),
});

export type TrapezoidIntroProps = z.infer<typeof trapezoidIntroSchema>;

export const TrapezoidIntroLesson: React.FC<TrapezoidIntroProps> = ({
  lessonTitle,
  week,
  period,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stepLabel =
    frame < 150
      ? '1. Làm quen hình thang'
      : frame < 360
        ? '2. Đặc điểm hình thang ABCD'
        : frame < 570
          ? '3. Hình thang vuông ABCD'
          : '4. Mẹo nhận diện khi xoay';

  return (
    <EduRobotFrame
      badge={`Toán 5 • Tuần ${week} • Tiết ${period}`}
      title={lessonTitle}
      stepLabel={stepLabel}
    >
      {frame < 150 && <IntroScene frame={frame} fps={fps} />}
      {frame >= 150 && frame < 360 && <ElementsScene frame={frame} fps={fps} />}
      {frame >= 360 && frame < 570 && <RightTrapezoidScene frame={frame} fps={fps} />}
      {frame >= 570 && <TiltedTipScene frame={frame} fps={fps} />}
    </EduRobotFrame>
  );
};

const IntroScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const titleScale = spring({ frame, fps, config: { damping: 14, stiffness: 110 } });
  const cardOpacity = interpolate(frame, [20, 45], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bubbleOpacity = interpolate(frame, [60, 88], [0, 1], {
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
        <div style={{ fontSize: 42, fontWeight: 900, color: COLORS.navy, lineHeight: 1.2 }}>
          HÌNH THANG • HÌNH THANG VUÔNG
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
        {/* Cyan trapezoid matching kp2.png */}
        <svg width="260" height="150" viewBox="0 0 260 150">
          <polygon
            points="70,30 185,30 245,125 15,125"
            fill="#38BDF8"
            stroke="#0284C7"
            strokeWidth="4"
          />
          <text x="130" y="145" fontSize="18" fontWeight="800" fill={COLORS.navy} textAnchor="middle">
            Hình thang
          </text>
        </svg>

        <div style={{ textAlign: 'left', flex: 1 }}>
          <div style={{ fontSize: 26, fontWeight: 800, color: COLORS.navy, lineHeight: 1.45 }}>
            Hình thang có{' '}
            <span style={{ color: COLORS.blue }}>đặc điểm gì nổi bật</span>? Thế nào là{' '}
            <span style={{ color: COLORS.emerald }}>hình thang vuông</span>?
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
            Rô-bốt gợi ý: Hãy quan sát cặp cạnh song song và dùng thước ê-ke kiểm tra góc vuông nhé!
          </div>
        </div>
      </div>
    </div>
  );
};

const ElementsScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const baseHighlight = interpolate(frame, [215, 255], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sideHighlight = interpolate(frame, [285, 325], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const extLen = interpolate(frame, [225, 265], [0, 90], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rulePop = spring({
    frame: Math.max(0, frame - 300),
    fps,
    config: { damping: 16, stiffness: 100 },
  });

  const caption =
    frame < 220
      ? 'Quan sát hình thang ABCD được vẽ trên lưới ô vuông.'
      : frame < 290
        ? 'Hai cạnh đáy AB và DC song song với nhau (kéo dài mãi không cắt nhau).'
        : 'Hai cạnh còn lại AD và BC gọi là hai cạnh bên của hình thang.';

  const gridXs = [190, 250, 310, 370, 430, 490, 550, 610, 670, 730, 790, 850, 910];
  const gridYs = [45, 105, 165, 225, 285];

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
          fontSize: 24,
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
        {/* Grid background */}
        {gridXs.map((gx) => (
          <line key={`gx-${gx}`} x1={gx} y1={45} x2={gx} y2={285} stroke="#E2E8F0" strokeWidth="1.5" />
        ))}
        {gridYs.map((gy) => (
          <line key={`gy-${gy}`} x1={190} y1={gy} x2={910} y2={gy} stroke="#E2E8F0" strokeWidth="1.5" />
        ))}

        {/* Trapezoid ABCD */}
        <polygon
          points="370,105 670,105 850,285 250,285"
          fill="#ECFEFF"
          stroke="#10B981"
          strokeWidth="3.5"
        />

        {/* Parallel dashed extensions & highlighted bases AB, DC */}
        {baseHighlight > 0.05 && (
          <g opacity={baseHighlight}>
            <line
              x1={370 - extLen}
              y1="105"
              x2="370"
              y2="105"
              stroke={COLORS.blue}
              strokeWidth="2.5"
              strokeDasharray="7 6"
            />
            <line
              x1="670"
              y1="105"
              x2={670 + extLen}
              y2="105"
              stroke={COLORS.blue}
              strokeWidth="2.5"
              strokeDasharray="7 6"
            />
            <line
              x1={250 - extLen}
              y1="285"
              x2="250"
              y2="285"
              stroke={COLORS.blue}
              strokeWidth="2.5"
              strokeDasharray="7 6"
            />
            <line
              x1="850"
              y1="285"
              x2={850 + extLen}
              y2="285"
              stroke={COLORS.blue}
              strokeWidth="2.5"
              strokeDasharray="7 6"
            />

            <line x1="370" y1="105" x2="670" y2="105" stroke={COLORS.blue} strokeWidth="6" />
            <line x1="250" y1="285" x2="850" y2="285" stroke={COLORS.blue} strokeWidth="6" />

            {/* Parallel chevrons >> */}
            <polyline points="512,98 522,105 512,112" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
            <polyline points="522,98 532,105 522,112" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
            <polyline points="542,278 552,285 542,292" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
            <polyline points="552,278 562,285 552,292" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />

            <text x="520" y="82" fontSize="21" fontWeight="900" fill={COLORS.blue} textAnchor="middle">
              Cạnh đáy AB
            </text>
            <text x="550" y="322" fontSize="21" fontWeight="900" fill={COLORS.blue} textAnchor="middle">
              Cạnh đáy DC (AB song song DC)
            </text>
          </g>
        )}

        {/* Side edges AD and BC */}
        {sideHighlight > 0.05 && (
          <g opacity={sideHighlight}>
            <line x1="370" y1="105" x2="250" y2="285" stroke={COLORS.orange} strokeWidth="5.5" />
            <line x1="670" y1="105" x2="850" y2="285" stroke={COLORS.orange} strokeWidth="5.5" />
            <text x="230" y="195" fontSize="21" fontWeight="900" fill={COLORS.orange} textAnchor="middle">
              Cạnh bên AD
            </text>
            <text x="835" y="195" fontSize="21" fontWeight="900" fill={COLORS.orange} textAnchor="middle">
              Cạnh bên BC
            </text>
          </g>
        )}

        {/* Vertices */}
        <circle cx="370" cy="105" r="5" fill={COLORS.navy} />
        <circle cx="670" cy="105" r="5" fill={COLORS.navy} />
        <circle cx="850" cy="285" r="5" fill={COLORS.navy} />
        <circle cx="250" cy="285" r="5" fill={COLORS.navy} />
        <text x="356" y="92" fontSize="22" fontWeight="900" fill={COLORS.navy}>
          A
        </text>
        <text x="678" y="92" fontSize="22" fontWeight="900" fill={COLORS.navy}>
          B
        </text>
        <text x="862" y="302" fontSize="22" fontWeight="900" fill={COLORS.navy}>
          C
        </text>
        <text x="228" y="302" fontSize="22" fontWeight="900" fill={COLORS.navy}>
          D
        </text>
      </svg>

      <div
        style={{
          opacity: Math.max(0.25, rulePop),
          background: '#EEF2FF',
          border: '2px solid #A5B4FC',
          borderRadius: 16,
          padding: '10px 28px',
          fontSize: 22,
          fontWeight: 800,
          color: COLORS.navy,
          textAlign: 'center',
        }}
      >
        💡 Hình thang có một cặp cạnh đối diện song song.
      </div>
    </div>
  );
};

const RightTrapezoidScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const ekeTopProgress = spring({
    frame: Math.max(0, frame - 415),
    fps,
    config: { damping: 15, stiffness: 90 },
  });
  const ekeBotProgress = spring({
    frame: Math.max(0, frame - 465),
    fps,
    config: { damping: 15, stiffness: 90 },
  });
  const sideHighlight = interpolate(frame, [500, 540], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const ekeTopShift = interpolate(ekeTopProgress, [0, 1], [110, 0]);
  const ekeBotShift = interpolate(ekeBotProgress, [0, 1], [110, 0]);
  const ekeTopOpacity = interpolate(frame, [412, 430], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ekeBotOpacity = interpolate(frame, [462, 480], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const caption =
    frame < 420
      ? 'Xét hình thang vuông ABCD có cạnh bên AD dựng thẳng đứng.'
      : frame < 500
        ? 'Dùng thước ê-ke kiểm tra hai góc tại đỉnh A và đỉnh D...'
        : 'Cạnh bên AD vuông góc với cả hai đáy AB và DC (AD là chiều cao)!';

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
          fontSize: 24,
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
        {/* Right Trapezoid ABCD matching 3a.png */}
        <polygon
          points="350,75 680,75 800,275 350,275"
          fill="#ECFDF5"
          stroke="#16A34A"
          strokeWidth="4"
        />

        {/* Top-left Set Square (Ê-ke) at A(350, 75) */}
        {ekeTopOpacity > 0.02 && (
          <g transform={`translate(${ekeTopShift}, 0)`} opacity={ekeTopOpacity}>
            <polygon
              points="350,75 455,75 350,155"
              fill="#38BDF8"
              fillOpacity="0.88"
              stroke="#0284C7"
              strokeWidth="2.5"
            />
            <polygon
              points="366,91 418,91 366,130"
              fill="#ECFDF5"
              stroke="#0284C7"
              strokeWidth="1.5"
            />
          </g>
        )}

        {/* Bottom-left Set Square (Ê-ke) at D(350, 275) */}
        {ekeBotOpacity > 0.02 && (
          <g transform={`translate(${ekeBotShift}, 0)`} opacity={ekeBotOpacity}>
            <polygon
              points="350,275 350,170 430,275"
              fill="#38BDF8"
              fillOpacity="0.88"
              stroke="#0284C7"
              strokeWidth="2.5"
            />
            <polygon
              points="366,259 366,207 405,259"
              fill="#ECFDF5"
              stroke="#0284C7"
              strokeWidth="1.5"
            />
          </g>
        )}

        {/* Right-angle square marks */}
        {ekeTopProgress > 0.7 && (
          <polyline
            points="350,95 370,95 370,75"
            fill="none"
            stroke={COLORS.rose}
            strokeWidth="3"
          />
        )}
        {ekeBotProgress > 0.7 && (
          <polyline
            points="350,255 370,255 370,275"
            fill="none"
            stroke={COLORS.rose}
            strokeWidth="3"
          />
        )}

        {/* Highlighted perpendicular side AD */}
        {sideHighlight > 0.05 && (
          <g opacity={sideHighlight}>
            <line x1="350" y1="75" x2="350" y2="275" stroke={COLORS.rose} strokeWidth="6" />
            <text x="240" y="168" fontSize="22" fontWeight="900" fill={COLORS.rose} textAnchor="middle">
              Cạnh bên AD
            </text>
            <text x="240" y="196" fontSize="19" fontWeight="800" fill={COLORS.emerald} textAnchor="middle">
              (Chiều cao)
            </text>
          </g>
        )}

        {/* Base labels */}
        <text x="515" y="58" fontSize="20" fontWeight="800" fill={COLORS.blue} textAnchor="middle">
          Đáy AB
        </text>
        <text x="575" y="308" fontSize="20" fontWeight="800" fill={COLORS.blue} textAnchor="middle">
          Đáy DC
        </text>

        {/* Vertex labels */}
        <text x="330" y="66" fontSize="22" fontWeight="900" fill={COLORS.navy}>
          A
        </text>
        <text x="690" y="66" fontSize="22" fontWeight="900" fill={COLORS.navy}>
          B
        </text>
        <text x="810" y="294" fontSize="22" fontWeight="900" fill={COLORS.navy}>
          C
        </text>
        <text x="328" y="296" fontSize="22" fontWeight="900" fill={COLORS.navy}>
          D
        </text>
      </svg>

      <div
        style={{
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
        💡 Hình thang có một cạnh bên vuông góc với hai đáy gọi là hình thang vuông.
      </div>
    </div>
  );
};

const TiltedTipScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const localFrame = Math.max(0, frame - 570);
  const rotateProgress = spring({
    frame: Math.max(0, localFrame - 15),
    fps,
    config: { damping: 16, stiffness: 65 },
  });
  const angle = interpolate(rotateProgress, [0, 1], [0, -32]);
  const tip1 = interpolate(localFrame, [10, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const tip2 = interpolate(localFrame, [35, 55], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const tip3 = interpolate(localFrame, [60, 85], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        gap: 32,
        height: '100%',
        padding: '0 16px',
      }}
    >
      {/* Left rotating right-trapezoid + ê-ke */}
      <div
        style={{
          background: '#F0F9FF',
          border: '3px solid #7DD3FC',
          borderRadius: 24,
          padding: 20,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <div style={{ fontSize: 19, fontWeight: 900, color: '#0369A1' }}>
          XOAY NGHIÊNG VẪN VUÔNG GÓC!
        </div>
        <svg width="360" height="270" viewBox="0 0 360 270">
          <g transform={`rotate(${angle}, 180, 145)`}>
            <polygon
              points="95,70 235,70 285,205 95,205"
              fill="#FEF08A"
              stroke="#16A34A"
              strokeWidth="4"
            />
            {/* Top-left ê-ke */}
            <polygon
              points="95,70 165,70 95,125"
              fill="#38BDF8"
              fillOpacity="0.85"
              stroke="#0284C7"
              strokeWidth="2"
            />
            {/* Bottom-left ê-ke */}
            <polygon
              points="95,205 95,140 155,205"
              fill="#38BDF8"
              fillOpacity="0.85"
              stroke="#0284C7"
              strokeWidth="2"
            />
            <polyline
              points="95,88 113,88 113,70"
              fill="none"
              stroke={COLORS.rose}
              strokeWidth="3"
            />
            <polyline
              points="95,187 113,187 113,205"
              fill="none"
              stroke={COLORS.rose}
              strokeWidth="3"
            />
            <line x1="95" y1="70" x2="95" y2="205" stroke={COLORS.rose} strokeWidth="5" />
          </g>
        </svg>
      </div>

      {/* Right Checklist */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          background: '#F8FAFC',
          border: '2px solid #CBD5E1',
          borderRadius: 24,
          padding: '28px 32px',
        }}
      >
        <div style={{ fontSize: 23, fontWeight: 900, color: COLORS.blue }}>
          MẸO NHẬN DIỆN HÌNH THANG VUÔNG:
        </div>

        <div
          style={{
            opacity: tip1,
            background: '#FFFFFF',
            borderLeft: `5px solid ${COLORS.blue}`,
            borderRadius: 14,
            padding: '12px 18px',
            fontSize: 21,
            fontWeight: 800,
            color: COLORS.navy,
          }}
        >
          1. Tìm hai cạnh đáy song song với nhau.
        </div>

        <div
          style={{
            opacity: tip2,
            background: '#FFFFFF',
            borderLeft: `5px solid ${COLORS.sky}`,
            borderRadius: 14,
            padding: '12px 18px',
            fontSize: 21,
            fontWeight: 800,
            color: COLORS.navy,
          }}
        >
          2. Đặt thước ê-ke vào cạnh bên để kiểm tra góc vuông.
        </div>

        <div
          style={{
            opacity: tip3,
            background: '#ECFDF5',
            border: `2px solid ${COLORS.emerald}`,
            borderRadius: 16,
            padding: '14px 18px',
            fontSize: 22,
            fontWeight: 900,
            color: '#065F46',
          }}
        >
          3. Dù xoay nghiêng, có 1 cạnh bên vuông góc với 2 đáy ⇒ Vẫn là hình thang vuông!
        </div>
      </div>
    </div>
  );
};
