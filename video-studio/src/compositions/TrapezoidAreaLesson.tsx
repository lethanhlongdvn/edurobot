import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { EduRobotFrame } from '../components/EduRobotFrame';
import { COLORS } from '../theme';

export const trapezoidAreaSchema = z.object({
  lessonTitle: z.string(),
  week: z.string(),
  period: z.string(),
  exampleBaseTop: z.number().positive(),
  exampleBaseBottom: z.number().positive(),
  exampleHeight: z.number().positive(),
  unit: z.string(),
});

export type TrapezoidAreaProps = z.infer<typeof trapezoidAreaSchema>;

export const TrapezoidAreaLesson: React.FC<TrapezoidAreaProps> = ({
  lessonTitle,
  week,
  period,
  exampleBaseTop,
  exampleBaseBottom,
  exampleHeight,
  unit,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stepLabel =
    frame < 135
      ? '1. Đặt vấn đề'
      : frame < 285
        ? '2. Cắt theo đường AM'
        : frame < 480
          ? '3. Ghép thành tam giác ADK'
          : frame < 630
            ? '4. Rút ra công thức'
            : '5. Ví dụ áp dụng';

  const sumBases = exampleBaseBottom + exampleBaseTop;
  const exampleArea = (sumBases * exampleHeight) / 2;
  const formattedArea = Number.isInteger(exampleArea)
    ? String(exampleArea)
    : exampleArea.toFixed(1).replace('.', ',');

  return (
    <EduRobotFrame
      badge={`Toán 5 • Tuần ${week} • Tiết ${period}`}
      title={lessonTitle}
      stepLabel={stepLabel}
    >
      {frame < 135 && <IntroScene frame={frame} fps={fps} />}
      {frame >= 135 && frame < 480 && <CutAndRotateScene frame={frame} fps={fps} />}
      {frame >= 480 && frame < 630 && <FormulaScene frame={frame} fps={fps} />}
      {frame >= 630 && (
        <ExampleScene
          frame={frame}
          fps={fps}
          baseTop={exampleBaseTop}
          baseBottom={exampleBaseBottom}
          height={exampleHeight}
          unit={unit}
          areaText={formattedArea}
        />
      )}
    </EduRobotFrame>
  );
};

const IntroScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const titleScale = spring({ frame, fps, config: { damping: 14, stiffness: 110 } });
  const cardOpacity = interpolate(frame, [20, 45], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bubbleOpacity = interpolate(frame, [55, 80], [0, 1], {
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
        <div style={{ fontSize: 44, fontWeight: 900, color: COLORS.navy, lineHeight: 1.2 }}>
          DIỆN TÍCH HÌNH THANG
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
        <svg width="260" height="160" viewBox="0 0 260 160">
          {/* Trapezoid matching SGK Hình công thức.png */}
          <polygon
            points="65,30 165,30 235,130 25,130"
            fill="#FEF08A"
            stroke="#16A34A"
            strokeWidth="4"
          />
          <line
            x1="65"
            y1="30"
            x2="65"
            y2="130"
            stroke={COLORS.rose}
            strokeWidth="3"
            strokeDasharray="6 5"
          />
          <polyline
            points="65,116 79,116 79,130"
            fill="none"
            stroke={COLORS.rose}
            strokeWidth="2.5"
          />
          <text x="115" y="21" fontSize="20" fontWeight="900" fill="#0284C7" textAnchor="middle">
            b
          </text>
          <text x="130" y="153" fontSize="20" fontWeight="900" fill={COLORS.blue} textAnchor="middle">
            a
          </text>
          <text x="74" y="88" fontSize="20" fontWeight="900" fill={COLORS.rose}>
            h
          </text>
        </svg>

        <div style={{ textAlign: 'left', flex: 1 }}>
          <div style={{ fontSize: 26, fontWeight: 800, color: COLORS.navy, lineHeight: 1.45 }}>
            Làm thế nào để tính diện tích hình thang khi biết{' '}
            <span style={{ color: COLORS.blue }}>độ dài hai đáy a, b</span> và{' '}
            <span style={{ color: COLORS.rose }}>chiều cao h</span>?
          </div>
          <div
            style={{
              opacity: bubbleOpacity,
              marginTop: 14,
              background: '#EFF6FF',
              borderLeft: `6px solid ${COLORS.blue}`,
              padding: '12px 18px',
              borderRadius: 12,
              fontSize: 21,
              fontWeight: 700,
              color: '#1E40AF',
            }}
          >
            Rô-bốt gợi ý: Cắt ghép hình thang thành hình tam giác đã học để tính diện tích nhé!
          </div>
        </div>
      </div>
    </div>
  );
};

const CutAndRotateScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  // Coordinates from kp b.png:
  // D(280,275), A(330,105), H(330,275), B(490,105), C(660,275), M(575,190), K(820,275)
  const cutDraw = interpolate(frame, [155, 210], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const detach = spring({
    frame: Math.max(0, frame - 220),
    fps,
    config: { damping: 16, stiffness: 100 },
  });

  const rotateProgress = spring({
    frame: Math.max(0, frame - 295),
    fps,
    config: { damping: 16, stiffness: 58 },
  });

  const triHighlight = interpolate(frame, [410, 445], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const clampedRot = Math.min(1, Math.max(0, rotateProgress));
  const detachX = 8 * detach * (1 - clampedRot);
  const detachY = -8 * detach * (1 - clampedRot);
  const arcDy = 45 * Math.sin(clampedRot * Math.PI);
  const deg = interpolate(rotateProgress, [0, 1], [0, 180]);

  const abmFillOpacity = interpolate(frame, [195, 235], [0.25, 0.88], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cutLineOpacity = interpolate(rotateProgress, [0, 0.15], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const labelB_Opacity = Math.max(0, 1 - clampedRot * 2.5);

  const caption =
    frame < 215
      ? 'Cho hình thang ABCD có đường cao AH. Lấy M là trung điểm cạnh bên BC.'
      : frame < 285
        ? 'Cắt hình thang ABCD theo đoạn thẳng AM để tách tam giác ABM.'
        : frame < 410
          ? 'Xoay tam giác ABM 180° quanh điểm M để ghép vào cạnh MC...'
          : 'Ta ghép được hình tam giác ADK có cùng chiều cao AH và đáy DK = DC + AB!';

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

      <svg width="1100" height="360" viewBox="0 -35 1100 415" style={{ overflow: 'visible' }}>
        {/* Fixed piece AMCD */}
        <polygon
          points="330,105 575,190 660,275 280,275"
          fill="#FEF08A"
          fillOpacity="0.85"
          stroke="#16A34A"
          strokeWidth="3.5"
        />

        {/* Altitude AH */}
        <line
          x1="330"
          y1="105"
          x2="330"
          y2="275"
          stroke={COLORS.rose}
          strokeWidth="3"
          strokeDasharray="6 5"
        />
        <polyline
          points="330,261 344,261 344,275"
          fill="none"
          stroke={COLORS.rose}
          strokeWidth="2.5"
        />
        <text x="342" y="198" fontSize="22" fontWeight="900" fill={COLORS.rose}>
          h
        </text>

        {/* Rotating piece ABM around M(575, 190) */}
        <g transform={`translate(${detachX}, ${detachY + arcDy}) rotate(${deg}, 575, 190)`}>
          <polygon
            points="330,105 490,105 575,190"
            fill="#38BDF8"
            fillOpacity={abmFillOpacity}
            stroke="#0284C7"
            strokeWidth="3.5"
          />
          <g transform={`translate(465, 133) rotate(${-deg})`}>
            <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
            <text x="0" y="7" fontSize="18" fontWeight="900" fill="#0284C7" textAnchor="middle">
              1
            </text>
          </g>
        </g>

        {/* Animated cut line AM */}
        {cutDraw > 0 && cutLineOpacity > 0.02 && (
          <line
            x1="330"
            y1="105"
            x2={330 + (575 - 330) * cutDraw}
            y2={105 + (190 - 105) * cutDraw}
            stroke={COLORS.rose}
            strokeWidth="4"
            strokeDasharray="8 6"
            opacity={cutLineOpacity}
          />
        )}

        {/* Equal-segment ticks on BM and MC before rotation */}
        {cutLineOpacity > 0.05 && (
          <g opacity={cutLineOpacity}>
            <line x1="526" y1="154" x2="539" y2="141" stroke="#16A34A" strokeWidth="3" />
            <line x1="611" y1="239" x2="624" y2="226" stroke="#16A34A" strokeWidth="3" />
          </g>
        )}

        {/* Midpoint M */}
        <circle cx="575" cy="190" r="6" fill={COLORS.navy} />
        <text x="588" y="184" fontSize="22" fontWeight="900" fill={COLORS.navy}>
          M
        </text>

        {/* Fixed Vertex Labels */}
        <text x="314" y="92" fontSize="22" fontWeight="900" fill={COLORS.navy}>
          A
        </text>
        <text x="258" y="298" fontSize="22" fontWeight="900" fill={COLORS.navy}>
          D
        </text>
        <text x="322" y="300" fontSize="21" fontWeight="900" fill={COLORS.rose}>
          H
        </text>
        <text x="652" y="300" fontSize="22" fontWeight="900" fill={COLORS.navy}>
          C
        </text>
        {labelB_Opacity > 0.05 && (
          <text x="488" y="92" fontSize="22" fontWeight="900" fill={COLORS.navy} opacity={labelB_Opacity}>
            B
          </text>
        )}

        {/* Triangle ADK Highlight & Bottom Labels */}
        {triHighlight > 0.05 && (
          <g opacity={triHighlight}>
            <polygon
              points="330,105 280,275 820,275"
              fill="none"
              stroke={COLORS.primary}
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <text x="828" y="298" fontSize="22" fontWeight="900" fill={COLORS.primary}>
              K
            </text>
            <text x="470" y="326" fontSize="21" fontWeight="900" fill={COLORS.blue} textAnchor="middle">
              DC = a
            </text>
            <text x="740" y="326" fontSize="21" fontWeight="900" fill="#0284C7" textAnchor="middle">
              CK = AB = b
            </text>
            <text x="550" y="360" fontSize="23" fontWeight="900" fill={COLORS.primary} textAnchor="middle">
              Đáy DK = DC + CK = a + b
            </text>
          </g>
        )}
      </svg>

      {/* Bottom deduction pill */}
      <div
        style={{
          background: triHighlight > 0.7 ? '#EEF2FF' : '#FFF7ED',
          border: `2px solid ${triHighlight > 0.7 ? '#A5B4FC' : '#FDBA74'}`,
          borderRadius: 16,
          padding: '10px 26px',
          fontSize: 21,
          fontWeight: 800,
          color: triHighlight > 0.7 ? COLORS.navy : '#9A3412',
          textAlign: 'center',
        }}
      >
        {triHighlight > 0.7
          ? 'Diện tích hình thang ABCD = Diện tích tam giác ADK = (DK × AH) : 2 = (a + b) × h : 2'
          : 'Mẹo: Cắt theo AM (M là trung điểm BC) rồi xoay 180° quanh M để ghép thành tam giác!'}
      </div>
    </div>
  );
};

const FormulaScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const localFrame = Math.max(0, frame - 480);
  const cardScale = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 100 } });
  const formulaOpacity = interpolate(localFrame, [25, 50], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rhymeOpacity = interpolate(localFrame, [65, 95], [0, 1], {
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
          QUY TẮC TÍNH DIỆN TÍCH HÌNH THANG
        </div>
        <div style={{ fontSize: 26, fontWeight: 800, color: COLORS.navy, lineHeight: 1.4 }}>
          Muốn tính diện tích hình thang, ta lấy{' '}
          <span style={{ color: COLORS.blue }}>tổng độ dài hai đáy</span> nhân với{' '}
          <span style={{ color: COLORS.rose }}>chiều cao</span> (cùng một đơn vị đo) rồi{' '}
          <span style={{ color: COLORS.emerald }}>chia cho 2</span>.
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
          padding: '18px 46px',
        }}
      >
        {/* Fraction formula S = ((a + b) x h) / 2 */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            fontSize: 50,
            fontWeight: 900,
            color: COLORS.rose,
          }}
        >
          <span>S</span>
          <span>=</span>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ padding: '0 16px', lineHeight: 1.15 }}>(a + b) × h</span>
            <div style={{ width: '100%', height: 5, background: COLORS.rose, borderRadius: 4 }} />
            <span style={{ padding: '4px 16px 0', lineHeight: 1.15 }}>2</span>
          </div>
        </div>

        <div
          style={{
            borderLeft: '3px solid #FECDD3',
            paddingLeft: 32,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            fontSize: 21,
            fontWeight: 700,
            color: COLORS.navy,
          }}
        >
          <div>
            • <strong style={{ color: COLORS.rose }}>S</strong> là diện tích
          </div>
          <div>
            • <strong style={{ color: COLORS.blue }}>a, b</strong> là độ dài các cạnh đáy
          </div>
          <div>
            • <strong style={{ color: COLORS.rose }}>h</strong> là chiều cao (cùng đơn vị đo với a, b)
          </div>
        </div>
      </div>

      <div
        style={{
          opacity: rhymeOpacity,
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
        🤖 &quot;Đáy lớn, đáy bé ta mang cộng vào • Rồi đem nhân với chiều cao • Chia đôi kết quả thế nào cũng ra!&quot;
      </div>
    </div>
  );
};

const ExampleScene: React.FC<{
  frame: number;
  fps: number;
  baseTop: number;
  baseBottom: number;
  height: number;
  unit: string;
  areaText: string;
}> = ({ frame, fps, baseTop, baseBottom, height, unit, areaText }) => {
  const localFrame = Math.max(0, frame - 630);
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
      {/* Illustrated Example Trapezoid */}
      <div
        style={{
          transform: `scale(${pop})`,
          background: '#F0FDF4',
          border: '3px solid #86EFAC',
          borderRadius: 24,
          padding: 24,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <div style={{ fontSize: 20, fontWeight: 900, color: '#15803D' }}>
          VÍ DỤ (BÀI 1a • TIẾT 62)
        </div>
        <svg width="340" height="220" viewBox="0 0 340 220">
          <polygon
            points="90,45 220,45 305,175 35,175"
            fill="#FEF08A"
            stroke="#16A34A"
            strokeWidth="4"
          />
          <line
            x1="90"
            y1="45"
            x2="90"
            y2="175"
            stroke={COLORS.rose}
            strokeWidth="3.5"
            strokeDasharray="6 5"
          />
          <polyline
            points="90,161 104,161 104,175"
            fill="none"
            stroke={COLORS.rose}
            strokeWidth="2.5"
          />
          <text x="155" y="30" fontSize="22" fontWeight="900" fill="#0284C7" textAnchor="middle">
            b = {baseTop} {unit}
          </text>
          <text x="102" y="118" fontSize="22" fontWeight="900" fill={COLORS.rose}>
            h = {height} {unit}
          </text>
          <text x="170" y="206" fontSize="22" fontWeight="900" fill={COLORS.blue} textAnchor="middle">
            a = {baseBottom} {unit}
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
          Tính diện tích hình thang:
        </div>

        <div style={{ opacity: step1, fontSize: 25, fontWeight: 700, color: COLORS.navy }}>
          Áp dụng công thức: <strong style={{ color: COLORS.rose }}>S = (a + b) × h : 2</strong>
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
          S = ({baseBottom} + {baseTop}) × {height} : 2 ={' '}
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
