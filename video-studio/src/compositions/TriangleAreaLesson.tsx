import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { EduRobotFrame } from '../components/EduRobotFrame';
import { COLORS } from '../theme';

export const triangleAreaSchema = z.object({
  lessonTitle: z.string(),
  week: z.string(),
  period: z.string(),
  exampleBase: z.number().positive(),
  exampleHeight: z.number().positive(),
  unit: z.string(),
});

export type TriangleAreaProps = z.infer<typeof triangleAreaSchema>;

export const TriangleAreaLesson: React.FC<TriangleAreaProps> = ({
  lessonTitle,
  week,
  period,
  exampleBase,
  exampleHeight,
  unit,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stepLabel =
    frame < 135
      ? '1. Đặt vấn đề'
      : frame < 285
        ? '2. Cắt theo đường cao'
        : frame < 465
          ? '3. Ghép thành hình chữ nhật'
          : frame < 600
            ? '4. Rút ra công thức'
            : '5. Ví dụ áp dụng';

  const exampleArea = (exampleBase * exampleHeight) / 2;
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
      {frame >= 135 && frame < 465 && <CutAndFoldScene frame={frame} fps={fps} />}
      {frame >= 465 && frame < 600 && <FormulaScene frame={frame} fps={fps} />}
      {frame >= 600 && (
        <ExampleScene
          frame={frame}
          fps={fps}
          base={exampleBase}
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
          BÀI 25 • HÌNH HỌC LỚP 5
        </div>
        <div style={{ fontSize: 44, fontWeight: 900, color: COLORS.navy, lineHeight: 1.2 }}>
          DIỆN TÍCH HÌNH TAM GIÁC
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
          maxWidth: 960,
        }}
      >
        <svg width="240" height="150" viewBox="0 0 240 150">
          <polygon
            points="100,20 20,125 215,125"
            fill="#DCFCE7"
            stroke="#16A34A"
            strokeWidth="4"
          />
          <line
            x1="100"
            y1="20"
            x2="100"
            y2="125"
            stroke={COLORS.rose}
            strokeWidth="3"
            strokeDasharray="6 5"
          />
          <polyline
            points="100,113 112,113 112,125"
            fill="none"
            stroke={COLORS.rose}
            strokeWidth="2.5"
          />
          <text x="108" y="80" fontSize="20" fontWeight="900" fill={COLORS.rose}>
            h
          </text>
          <text x="115" y="145" fontSize="20" fontWeight="900" fill={COLORS.blue}>
            a
          </text>
        </svg>

        <div style={{ textAlign: 'left', flex: 1 }}>
          <div style={{ fontSize: 26, fontWeight: 800, color: COLORS.navy, lineHeight: 1.45 }}>
            Làm thế nào để tính diện tích hình tam giác khi biết{' '}
            <span style={{ color: COLORS.blue }}>độ dài đáy a</span> và{' '}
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
            Rô-bốt gợi ý: Hãy dùng 2 tấm bìa tam giác giống hệt nhau rồi cắt ghép nhé!
          </div>
        </div>
      </div>
    </div>
  );
};

const CutAndFoldScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  // Phase A (135-285): Show 2 triangles side by side, draw altitude AH, split into (1) and (2)
  // Phase B (285-465): Slide green triangle to center and rotate (1) and (2) to form rectangle NMCB
  const splitProgress = spring({
    frame: Math.max(0, frame - 205),
    fps,
    config: { damping: 16, stiffness: 90 },
  });

  const foldProgress = spring({
    frame: Math.max(0, frame - 305),
    fps,
    config: { damping: 15, stiffness: 65 },
  });

  const rectHighlight = interpolate(frame, [405, 435], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const altitudeDraw = interpolate(frame, [160, 195], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const greenShiftX = interpolate(foldProgress, [0, 1], [-260, 0]);
  const baseCopyShift = 250;

  // Before fold, pieces 1 & 2 separate slightly (-16 and +16). During fold, they move to x=0 and rotate 180 deg.
  const t1x = interpolate(foldProgress, [0, 1], [baseCopyShift - 16 * splitProgress, 0]);
  const t2x = interpolate(foldProgress, [0, 1], [baseCopyShift + 16 * splitProgress, 0]);
  const deg1 = interpolate(foldProgress, [0, 1], [0, -180]);
  const deg2 = interpolate(foldProgress, [0, 1], [0, 180]);

  const isFolding = frame >= 285;
  const caption =
    frame < 205
      ? 'Chuẩn bị 2 tấm bìa hình tam giác giống nhau (xanh và cam), vẽ đường cao AH.'
      : frame < 285
        ? 'Cắt tấm bìa cam theo đường cao AH thành hai mảnh ① và ②.'
        : rectHighlight < 0.7
          ? 'Xoay và ghép mảnh ①, ② vào tấm bìa xanh...'
          : 'Ta ghép được hình chữ nhật NMCB có chiều dài a, chiều rộng h!';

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
          fontSize: 25,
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

      <svg width="1100" height="370" viewBox="0 0 1100 380" style={{ overflow: 'visible' }}>
        {/* Green Triangle ABC: B(310,310), C(790,310), A(490,90) */}
        <g transform={`translate(${greenShiftX}, 0)`}>
          <polygon
            points="490,90 310,310 790,310"
            fill="#86EFAC"
            fillOpacity="0.85"
            stroke="#15803D"
            strokeWidth="3.5"
          />
          <line
            x1="490"
            y1="90"
            x2="490"
            y2="310"
            stroke={COLORS.rose}
            strokeWidth="2.5"
            strokeDasharray="7 5"
          />
          <text x="483" y="78" fontSize="20" fontWeight="900" fill={COLORS.navy}>
            A
          </text>
          <text x="290" y="335" fontSize="20" fontWeight="900" fill={COLORS.navy}>
            B
          </text>
          <text x="795" y="335" fontSize="20" fontWeight="900" fill={COLORS.navy}>
            C
          </text>
          <text x="483" y="338" fontSize="19" fontWeight="900" fill={COLORS.rose}>
            H
          </text>
          {!isFolding && (
            <text x="485" y="255" fontSize="20" fontWeight="800" fill="#14532D" textAnchor="middle">
              Tấm bìa xanh
            </text>
          )}
        </g>

        {/* Piece 1: ABH (490,90)-(310,310)-(490,310), midpoint of AB = (400,200) */}
        <g transform={`translate(${t1x}, 0) rotate(${deg1}, 400, 200)`}>
          <polygon
            points="490,90 310,310 490,310"
            fill="#FDBA74"
            fillOpacity="0.88"
            stroke="#C2410C"
            strokeWidth="3.5"
          />
          <g transform={`translate(430, 236) rotate(${-deg1})`}>
            <circle cx="0" cy="0" r="18" fill="#FFFFFF" stroke="#C2410C" strokeWidth="2.5" />
            <text x="0" y="7" fontSize="20" fontWeight="900" fill="#C2410C" textAnchor="middle">
              1
            </text>
          </g>
        </g>

        {/* Piece 2: AHC (490,90)-(490,310)-(790,310), midpoint of AC = (640,200) */}
        <g transform={`translate(${t2x}, 0) rotate(${deg2}, 640, 200)`}>
          <polygon
            points="490,90 490,310 790,310"
            fill="#FDE047"
            fillOpacity="0.85"
            stroke="#CA8A04"
            strokeWidth="3.5"
          />
          <g transform={`translate(590, 236) rotate(${-deg2})`}>
            <circle cx="0" cy="0" r="18" fill="#FFFFFF" stroke="#A16207" strokeWidth="2.5" />
            <text x="0" y="7" fontSize="20" fontWeight="900" fill="#A16207" textAnchor="middle">
              2
            </text>
          </g>
        </g>

        {/* Cutting dashed line on orange copy before fold */}
        {!isFolding && altitudeDraw > 0 && (
          <line
            x1={490 + baseCopyShift}
            y1="90"
            x2={490 + baseCopyShift}
            y2={90 + 220 * altitudeDraw}
            stroke={COLORS.rose}
            strokeWidth="4"
            strokeDasharray="8 6"
          />
        )}

        {/* Rectangle NMCB outline & dimension labels after fold */}
        {rectHighlight > 0.05 && (
          <g opacity={rectHighlight}>
            <rect
              x="310"
              y="90"
              width="480"
              height="220"
              fill="none"
              stroke={COLORS.primary}
              strokeWidth="5"
              rx="4"
            />
            <text x="290" y="82" fontSize="22" fontWeight="900" fill={COLORS.primary}>
              N
            </text>
            <text x="795" y="82" fontSize="22" fontWeight="900" fill={COLORS.primary}>
              M
            </text>
            {/* Dimension arrows / labels */}
            <text x="550" y="362" fontSize="23" fontWeight="900" fill={COLORS.blue} textAnchor="middle">
              Độ dài đáy BC = a
            </text>
            <text x="225" y="206" fontSize="22" fontWeight="900" fill={COLORS.rose} textAnchor="middle">
              Chiều cao h
            </text>
          </g>
        )}
      </svg>

      {/* Bottom deduction pill */}
      <div
        style={{
          opacity: isFolding ? Math.max(0.2, rectHighlight) : 1,
          background: rectHighlight > 0.7 ? '#EEF2FF' : '#FFF7ED',
          border: `2px solid ${rectHighlight > 0.7 ? '#A5B4FC' : '#FDBA74'}`,
          borderRadius: 16,
          padding: '10px 26px',
          fontSize: 22,
          fontWeight: 800,
          color: rectHighlight > 0.7 ? COLORS.navy : '#9A3412',
        }}
      >
        {rectHighlight > 0.7
          ? 'Diện tích hình chữ nhật NMCB = a × h (gấp 2 lần diện tích hình tam giác ABC)'
          : 'Mẹo: Hai tam giác giống nhau ghép lại tạo thành một hình chữ nhật!'}
      </div>
    </div>
  );
};

const FormulaScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const localFrame = Math.max(0, frame - 465);
  const cardScale = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 100 } });
  const formulaOpacity = interpolate(localFrame, [25, 50], [0, 1], {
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
        height: '100%',
      }}
    >
      <div
        style={{
          transform: `scale(${cardScale})`,
          background: 'linear-gradient(135deg, #EFF6FF, #EEF2FF)',
          border: '3px solid #93C5FD',
          borderRadius: 24,
          padding: '22px 36px',
          maxWidth: 1000,
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 900, color: COLORS.blue, marginBottom: 8 }}>
          QUY TẮC TÍNH DIỆN TÍCH HÌNH TAM GIÁC
        </div>
        <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.navy, lineHeight: 1.45 }}>
          Muốn tính diện tích hình tam giác, ta lấy{' '}
          <span style={{ color: COLORS.blue }}>độ dài đáy</span> nhân với{' '}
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
          padding: '22px 48px',
        }}
      >
        {/* Fraction formula S = (a x h) / 2 */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            fontSize: 54,
            fontWeight: 900,
            color: COLORS.rose,
          }}
        >
          <span>S</span>
          <span>=</span>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ padding: '0 14px', lineHeight: 1.15 }}>a × h</span>
            <div style={{ width: '100%', height: 5, background: COLORS.rose, borderRadius: 4 }} />
            <span style={{ padding: '4px 14px 0', lineHeight: 1.15 }}>2</span>
          </div>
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
            • <strong style={{ color: COLORS.rose }}>S</strong> là diện tích
          </div>
          <div>
            • <strong style={{ color: COLORS.blue }}>a</strong> là độ dài đáy
          </div>
          <div>
            • <strong style={{ color: COLORS.rose }}>h</strong> là chiều cao (cùng đơn vị đo với a)
          </div>
        </div>
      </div>
    </div>
  );
};

const ExampleScene: React.FC<{
  frame: number;
  fps: number;
  base: number;
  height: number;
  unit: string;
  areaText: string;
}> = ({ frame, fps, base, height, unit, areaText }) => {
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
      {/* Illustrated Example Triangle */}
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
          VÍ DỤ (BÀI 1a • TIẾT 58)
        </div>
        <svg width="340" height="220" viewBox="0 0 340 220">
          <polygon
            points="145,25 40,175 300,175"
            fill="#BBF7D0"
            stroke="#16A34A"
            strokeWidth="4"
          />
          <line
            x1="145"
            y1="25"
            x2="145"
            y2="175"
            stroke={COLORS.rose}
            strokeWidth="3.5"
            strokeDasharray="6 5"
          />
          <polyline
            points="145,161 159,161 159,175"
            fill="none"
            stroke={COLORS.rose}
            strokeWidth="2.5"
          />
          <text x="155" y="110" fontSize="22" fontWeight="900" fill={COLORS.rose}>
            h = {height} {unit}
          </text>
          <text x="170" y="206" fontSize="22" fontWeight="900" fill={COLORS.blue} textAnchor="middle">
            a = {base} {unit}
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
          Tính diện tích hình tam giác:
        </div>

        <div style={{ opacity: step1, fontSize: 26, fontWeight: 700, color: COLORS.navy }}>
          Áp dụng công thức: <strong style={{ color: COLORS.rose }}>S = (a × h) : 2</strong>
        </div>

        <div
          style={{
            opacity: step2,
            background: '#FFFFFF',
            border: `3px solid ${COLORS.emerald}`,
            borderRadius: 18,
            padding: '16px 24px',
            fontSize: 34,
            fontWeight: 900,
            color: COLORS.navy,
          }}
        >
          S = ({base} × {height}) : 2 ={' '}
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
