import React from 'react';
import { Composition } from 'remotion';
import { TriangleAreaLesson, triangleAreaSchema } from './compositions/TriangleAreaLesson';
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
