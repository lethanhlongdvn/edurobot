import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { EduRobotFrame } from '../components/EduRobotFrame';
import { COLORS } from '../theme';

export const circleAreaSchema = z.object({
  lessonTitle: z.string(),
  week: z.string(),
  period: z.string(),
  exampleRadius: z.number().positive(),
  unit: z.string(),
});

export type CircleAreaProps = z.infer<typeof circleAreaSchema>;

export const CircleAreaLesson: React.FC<CircleAreaProps> = ({
  lessonTitle,
  week,
  period,
  exampleRadius,
  unit,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stepLabel =
    frame < 135
      ? '1. Đặt vấn đề'
      : frame < 295
        ? '2. Chia 16 miếng quạt'
        : frame < 435
          ? '3. Ghép thành hình chữ nhật'
          : frame < 600
            ? '4. Rút ra công thức'
            : '5. Ví dụ áp dụng';

  const area = 3.14 * exampleRadius * exampleRadius;
  const formattedArea = Number.isInteger(area)
    ? String(area)
    : Number(area.toFixed(2)).toString().replace('.', ',');

  return (
    <EduRobotFrame
      badge={`Toán 5 • Tuần ${week} • Tiết ${period}`}
      title={lessonTitle}
      stepLabel={stepLabel}
    >
      {frame < 135 && <IntroScene frame={frame} fps={fps} />}
      {frame >= 135 && frame < 435 && <SectorCutAndMeshScene frame={frame} fps={fps} />}
      {frame >= 435 && frame < 600 && <FormulaScene frame={frame} fps={fps} />}
      {frame >= 600 && (
        <ExampleScene
          frame={frame}
          fps={fps}
          radius={exampleRadius}
          unit={unit}
          areaText={formattedArea}
        />
      )}
    </EduRobotFrame>
  );
};

const IntroScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const titleScale = spring({ frame, fps, config: { damping: 14, stiffness: 110 } });
  const cardOpacity = interpolate(frame, [16, 40], [0, 1], {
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
          background: 'linear-gradient(135deg, #CCFBF1, #E0F2FE)',
          border: '2px solid #5EEAD4',
          borderRadius: 24,
          padding: '16px 36px',
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 800, color: '#0F766E', marginBottom: 6 }}>
          BÀI 27 • HÌNH HỌC LỚP 5
        </div>
        <div style={{ fontSize: 42, fontWeight: 900, color: COLORS.navy, lineHeight: 1.2 }}>
          DIỆN TÍCH HÌNH TRÒN
        </div>
      </div>

      <div
        style={{
          opacity: cardOpacity,
          display: 'flex',
          alignItems: 'center',
          gap: 36,
          background: '#F8FAFC',
          border: '2px dashed #5EEAD4',
          borderRadius: 24,
          padding: '22px 36px',
          maxWidth: 980,
        }}
      >
        <svg width="200" height="165" viewBox="0 0 200 165">
          <defs>
            <pattern id="poolTiles" width="14" height="14" patternUnits="userSpaceOnUse">
              <path d="M 14 0 L 0 0 0 14" fill="none" stroke="#99F6E4" strokeWidth="1.2" />
            </pattern>
          </defs>
          <circle cx="100" cy="82" r="64" fill="#5EEAD4" fillOpacity="0.45" stroke="#0D9488" strokeWidth="4" />
          <circle cx="100" cy="82" r="62" fill="url(#poolTiles)" />
          <line x1="100" y1="82" x2="164" y2="82" stroke={COLORS.rose} strokeWidth="3.5" />
          <circle cx="100" cy="82" r="5" fill={COLORS.rose} />
          <text x="132" y="72" fontSize="22" fontWeight="900" fill={COLORS.rose} textAnchor="middle">
            r
          </text>
        </svg>

        <div style={{ textAlign: 'left', flex: 1 }}>
          <div style={{ fontSize: 26, fontWeight: 800, color: COLORS.navy, lineHeight: 1.45 }}>
            Làm thế nào để tính <span style={{ color: '#0F766E' }}>diện tích hình tròn</span> khi biết{' '}
            <span style={{ color: COLORS.rose }}>bán kính r</span>?
          </div>
          <div
            style={{
              opacity: bubbleOpacity,
              marginTop: 14,
              background: '#F0FDFA',
              borderLeft: '6px solid #0D9488',
              padding: '12px 18px',
              borderRadius: 12,
              fontSize: 20,
              fontWeight: 700,
              color: '#115E59',
            }}
          >
            Rô-bốt gợi ý: Cắt hình tròn thành nhiều miếng nhỏ bằng nhau rồi ghép thành hình gần giống hình chữ nhật nhé!
          </div>
        </div>
      </div>
    </div>
  );
};

const SectorCutAndMeshScene: React.FC<{ frame: number; fps: number }> = ({ frame }) => {
  const R = 132;
  const half = Math.PI / 16; // 11.25 deg
  const W = 2 * R * Math.sin(half); // ~51.50px
  const H = R * Math.cos(half); // ~129.46px
  const wx = R * Math.sin(half);
  const wy = -H;
  const wedgePath = `M 0 0 L ${-wx.toFixed(3)} ${wy.toFixed(3)} A ${R} ${R} 0 0 1 ${wx.toFixed(3)} ${wy.toFixed(3)} Z`;

  const cutReveal = interpolate(frame, [150, 200], [0.15, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const unfoldProg = interpolate(frame, [215, 290], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const meshProg = interpolate(frame, [300, 380], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const rectHighlight = interpolate(frame, [385, 415], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cx0 = 550;
  const cy0 = 168;
  const baseStartX = 550 - 4.25 * W;
  const yBottom = 234;
  const yTopMesh = yBottom - H;
  const gap = 46 * (1 - meshProg);

  const caption =
    frame < 210
      ? 'Chia hình tròn bán kính r thành 16 miếng quạt bằng nhau (8 miếng xanh ngọc, 8 miếng xanh dương).'
      : frame < 295
        ? 'Tách đôi 2 nửa hình tròn và bung mở thẳng thành hai dãy răng cưa...'
        : frame < 385
          ? 'Trượt lồng khít 16 miếng quạt đan xen vào nhau...'
          : 'Ta ghép được hình gần giống hình chữ nhật có chiều dài 3,14 × r và chiều rộng r!';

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
          fontSize: 22,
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
        {/* 8 Top Wedges (Teal) */}
        {Array.from({ length: 8 }).map((_, k) => {
          const startRot = -78.75 + k * 22.5;
          const rot = interpolate(unfoldProg, [0, 1], [startRot, 0]);
          const tx = interpolate(unfoldProg, [0, 1], [cx0, baseStartX + (k + 0.5) * W]);
          const ty = interpolate(unfoldProg, [0, 1], [cy0, yBottom - gap]);
          return (
            <g key={`top-${k}`} transform={`translate(${tx.toFixed(2)}, ${ty.toFixed(2)}) rotate(${rot.toFixed(2)})`}>
              <path
                d={wedgePath}
                fill="#2DD4BF"
                fillOpacity="0.88"
                stroke="#0F766E"
                strokeWidth={2.2}
                strokeOpacity={cutReveal}
              />
            </g>
          );
        })}

        {/* 8 Bottom Wedges (Sky Blue) */}
        {Array.from({ length: 8 }).map((_, j) => {
          const startRot = 258.75 - j * 22.5;
          const rot = interpolate(unfoldProg, [0, 1], [startRot, 180]);
          const tx = interpolate(unfoldProg, [0, 1], [cx0, baseStartX + (j + 1.0) * W]);
          const ty = interpolate(unfoldProg, [0, 1], [cy0, yTopMesh + gap]);
          return (
            <g key={`bot-${j}`} transform={`translate(${tx.toFixed(2)}, ${ty.toFixed(2)}) rotate(${rot.toFixed(2)})`}>
              <path
                d={wedgePath}
                fill="#38BDF8"
                fillOpacity="0.85"
                stroke="#0369A1"
                strokeWidth={2.2}
                strokeOpacity={cutReveal}
              />
            </g>
          );
        })}

        {/* Initial circle outer outline & radius r before unfolding */}
        {unfoldProg < 0.05 && (
          <g opacity={1 - unfoldProg * 20}>
            <circle cx={cx0} cy={cy0} r={R} fill="none" stroke="#0F766E" strokeWidth="3.5" />
            <line x1={cx0} y1={cy0} x2={cx0 + R} y2={cy0} stroke={COLORS.rose} strokeWidth="3.5" />
            <text x={cx0 + R / 2} y={cy0 - 12} fontSize="22" fontWeight="900" fill={COLORS.rose} textAnchor="middle">
              r
            </text>
          </g>
        )}

        {/* Rectangle approximation outline & dimensions after meshing */}
        {rectHighlight > 0.05 && (
          <g opacity={rectHighlight}>
            <rect
              x={baseStartX + 0.25 * W}
              y={yTopMesh}
              width={8 * W}
              height={H}
              fill="none"
              stroke={COLORS.primary}
              strokeWidth="4"
              strokeDasharray="8 6"
              rx="4"
            />
            <text x="550" y="286" fontSize="23" fontWeight="900" fill={COLORS.blue} textAnchor="middle">
              Chiều dài = Nửa chu vi = 3,14 × r
            </text>
            <text
              x={baseStartX + 8.75 * W + 75}
              y={yTopMesh + H / 2 + 6}
              fontSize="22"
              fontWeight="900"
              fill={COLORS.rose}
              textAnchor="middle"
            >
              Chiều rộng = r
            </text>
          </g>
        )}
      </svg>

      <div
        style={{
          background: rectHighlight > 0.7 ? '#EEF2FF' : '#FFF7ED',
          border: `2px solid ${rectHighlight > 0.7 ? '#A5B4FC' : '#FDBA74'}`,
          borderRadius: 16,
          padding: '10px 26px',
          fontSize: 21,
          fontWeight: 800,
          color: rectHighlight > 0.7 ? COLORS.navy : '#9A3412',
          textAlign: 'center',
        }}
      >
        {rectHighlight > 0.7
          ? 'Diện tích hình tròn = Chiều dài × Chiều rộng = (3,14 × r) × r = 3,14 × r × r'
          : 'Mẹo: Cắt hình tròn thành càng nhiều miếng nhỏ, hình ghép được càng giống hình chữ nhật!'}
      </div>
    </div>
  );
};

const FormulaScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const localFrame = Math.max(0, frame - 435);
  const cardScale = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 100 } });
  const formulaOpacity = interpolate(localFrame, [25, 50], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const warnOpacity = interpolate(localFrame, [65, 95], [0, 1], {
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
        gap: 18,
        height: '100%',
      }}
    >
      <div
        style={{
          transform: `scale(${cardScale})`,
          background: 'linear-gradient(135deg, #EFF6FF, #EEF2FF)',
          border: '3px solid #93C5FD',
          borderRadius: 24,
          padding: '18px 34px',
          maxWidth: 1020,
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 900, color: COLORS.blue, marginBottom: 6 }}>
          QUY TẮC TÍNH DIỆN TÍCH HÌNH TRÒN
        </div>
        <div style={{ fontSize: 27, fontWeight: 800, color: COLORS.navy, lineHeight: 1.4 }}>
          Muốn tính diện tích hình tròn, ta lấy số <span style={{ color: COLORS.rose }}>3,14</span> nhân với{' '}
          <span style={{ color: COLORS.blue }}>bán kính</span> rồi nhân với{' '}
          <span style={{ color: COLORS.blue }}>bán kính</span>.
        </div>
      </div>

      <div
        style={{
          opacity: formulaOpacity,
          display: 'flex',
          alignItems: 'center',
          gap: 44,
          background: '#FFF1F2',
          border: '3px solid #FDA4AF',
          borderRadius: 28,
          padding: '20px 48px',
        }}
      >
        <div
          style={{
            fontSize: 52,
            fontWeight: 900,
            color: COLORS.rose,
          }}
        >
          S = 3,14 × r × r
        </div>

        <div
          style={{
            borderLeft: '3px solid #FECDD3',
            paddingLeft: 32,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            fontSize: 22,
            fontWeight: 700,
            color: COLORS.navy,
          }}
        >
          <div>
            • <strong style={{ color: COLORS.rose }}>S</strong> là diện tích hình tròn
          </div>
          <div>
            • <strong style={{ color: COLORS.blue }}>r</strong> là bán kính hình tròn
          </div>
        </div>
      </div>

      <div
        style={{
          opacity: warnOpacity,
          background: '#FFF7ED',
          border: '2px solid #FDBA74',
          borderRadius: 16,
          padding: '10px 26px',
          fontSize: 20,
          fontWeight: 800,
          color: '#9A3412',
          textAlign: 'center',
        }}
      >
        ⚠️ Đừng nhầm với Chu vi (C = 3,14 × r × 2): Diện tích nhân bán kính với chính bán kính (r × r)!
      </div>
    </div>
  );
};

const ExampleScene: React.FC<{
  frame: number;
  fps: number;
  radius: number;
  unit: string;
  areaText: string;
}> = ({ frame, fps, radius, unit, areaText }) => {
  const localFrame = Math.max(0, frame - 600);
  const pop = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 100 } });
  const step1 = interpolate(localFrame, [15, 35], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const step2 = interpolate(localFrame, [40, 65], [0, 1], {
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
      {/* Left circle example */}
      <div
        style={{
          transform: `scale(${pop})`,
          background: '#F0FDFA',
          border: '3px solid #5EEAD4',
          borderRadius: 24,
          padding: 24,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <div style={{ fontSize: 20, fontWeight: 900, color: '#0F766E' }}>
          VÍ DỤ • SGK TIẾT 67
        </div>
        <svg width="280" height="220" viewBox="0 0 280 220">
          <circle cx="140" cy="110" r="88" fill="#99F6E4" stroke="#0D9488" strokeWidth="4" />
          <line x1="140" y1="110" x2="228" y2="110" stroke={COLORS.rose} strokeWidth="3.5" />
          <circle cx="140" cy="110" r="5" fill={COLORS.rose} />
          <text x="184" y="96" fontSize="20" fontWeight="900" fill={COLORS.rose} textAnchor="middle">
            r = {radius} {unit}
          </text>
        </svg>
      </div>

      {/* Solution Steps */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          background: '#F8FAFC',
          border: '2px solid #CBD5E1',
          borderRadius: 24,
          padding: '28px 34px',
        }}
      >
        <div style={{ fontSize: 24, fontWeight: 900, color: COLORS.blue }}>
          Tính diện tích hình tròn có bán kính {radius} {unit}:
        </div>

        <div style={{ opacity: step1, fontSize: 25, fontWeight: 700, color: COLORS.navy }}>
          Áp dụng công thức: <strong style={{ color: COLORS.rose }}>S = 3,14 × r × r</strong>
        </div>

        <div
          style={{
            opacity: step2,
            background: '#FFFFFF',
            border: `3px solid ${COLORS.emerald}`,
            borderRadius: 18,
            padding: '16px 24px',
            fontSize: 32,
            fontWeight: 900,
            color: COLORS.navy,
          }}
        >
          S = 3,14 × {radius} × {radius} ={' '}
          <span style={{ color: COLORS.emerald }}>
            {areaText} {unit}²
          </span>
        </div>

        <div
          style={{
            opacity: step2,
            fontSize: 20,
            fontWeight: 800,
            color: COLORS.primary,
          }}
        >
          Đáp số: {areaText} {unit}² • Chúc em học tốt cùng EduRobot 5!
        </div>
      </div>
    </div>
  );
};
