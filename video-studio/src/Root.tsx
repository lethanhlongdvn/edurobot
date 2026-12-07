import React from 'react';
import { Composition } from 'remotion';
import { TriangleAreaLesson, triangleAreaSchema } from './compositions/TriangleAreaLesson';
import { TrapezoidIntroLesson, trapezoidIntroSchema } from './compositions/TrapezoidIntroLesson';
import { DrawTrapezoidLesson, drawTrapezoidSchema } from './compositions/DrawTrapezoidLesson';
import { TrapezoidAreaLesson, trapezoidAreaSchema } from './compositions/TrapezoidAreaLesson';
import { CircleCompassLesson, circleCompassSchema } from './compositions/CircleCompassLesson';
import { CircleCircumferenceLesson, circleCircumferenceSchema } from './compositions/CircleCircumferenceLesson';
import { CircleAreaLesson, circleAreaSchema } from './compositions/CircleAreaLesson';
import { MotionVelocityLesson, motionVelocitySchema } from './compositions/MotionVelocityLesson';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Math58-TriangleArea"
        component={TriangleAreaLesson}
        durationInFrames={720}
        fps={30}
        width={1280}
        height={720}
        schema={triangleAreaSchema}
        defaultProps={{
          lessonTitle: 'BÀI 25: HÌNH TAM GIÁC. DIỆN TÍCH HÌNH TAM GIÁC (TIẾT 3)',
          week: '12',
          period: '58',
          exampleBase: 4,
          exampleHeight: 3,
          unit: 'cm',
        }}
      />

      <Composition
        id="Math60-TrapezoidIntro"
        component={TrapezoidIntroLesson}
        durationInFrames={720}
        fps={30}
        width={1280}
        height={720}
        schema={trapezoidIntroSchema}
        defaultProps={{
          lessonTitle: 'BÀI 26: HÌNH THANG. DIỆN TÍCH HÌNH THANG (TIẾT 1)',
          week: '12',
          period: '60',
        }}
      />

      <Composition
        id="Math61-DrawTrapezoid"
        component={DrawTrapezoidLesson}
        durationInFrames={720}
        fps={30}
        width={1280}
        height={720}
        schema={drawTrapezoidSchema}
        defaultProps={{
          lessonTitle: 'BÀI 26: HÌNH THANG (TIẾT 2 - VẼ HÌNH THANG)',
          week: '13',
          period: '61',
        }}
      />

      <Composition
        id="Math62-TrapezoidArea"
        component={TrapezoidAreaLesson}
        durationInFrames={780}
        fps={30}
        width={1280}
        height={720}
        schema={trapezoidAreaSchema}
        defaultProps={{
          lessonTitle: 'BÀI 26: HÌNH THANG (TIẾT 3 - DIỆN TÍCH HÌNH THANG)',
          week: '13',
          period: '62',
          exampleBaseTop: 4,
          exampleBaseBottom: 6,
          exampleHeight: 3,
          unit: 'cm',
        }}
      />

      <Composition
        id="Math64-CircleCompass"
        component={CircleCompassLesson}
        durationInFrames={780}
        fps={30}
        width={1280}
        height={720}
        schema={circleCompassSchema}
        defaultProps={{
          lessonTitle: 'BÀI 27: ĐƯỜNG TRÒN. CHU VI VÀ DIỆN TÍCH HÌNH TRÒN (TIẾT 1)',
          week: '13',
          period: '64',
          radiusCm: 2,
        }}
      />

      <Composition
        id="Math65-CircleCircumference"
        component={CircleCircumferenceLesson}
        durationInFrames={780}
        fps={30}
        width={1280}
        height={720}
        schema={circleCircumferenceSchema}
        defaultProps={{
          lessonTitle: 'BÀI 27: ĐƯỜNG TRÒN. CHU VI VÀ DIỆN TÍCH HÌNH TRÒN (TIẾT 2 - CHU VI HÌNH TRÒN)',
          week: '13',
          period: '65',
          demoDiameterDm: 2,
        }}
      />

      <Composition
        id="Math67-CircleArea"
        component={CircleAreaLesson}
        durationInFrames={780}
        fps={30}
        width={1280}
        height={720}
        schema={circleAreaSchema}
        defaultProps={{
          lessonTitle: 'BÀI 27: ĐƯỜNG TRÒN. CHU VI VÀ DIỆN TÍCH HÌNH TRÒN (TIẾT 4 - DIỆN TÍCH HÌNH TRÒN)',
          week: '14',
          period: '67',
          exampleRadius: 10,
          unit: 'cm',
        }}
      />

      <Composition
        id="Math136-Velocity"
        component={MotionVelocityLesson}
        durationInFrames={540}
        fps={30}
        width={1280}
        height={720}
        schema={motionVelocitySchema}
        defaultProps={{
          lessonTitle: 'BÀI 59: VẬN TỐC CỦA MỘT CHUYỂN ĐỘNG ĐỀU (TIẾT 1)',
          week: '28',
          period: '136',
          distanceKm: 180,
          timeHours: 2,
        }}
      />
    </>
  );
};
