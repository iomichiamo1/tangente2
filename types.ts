
import React from 'react';

export enum SlideType {
  INTRO = 'INTRO',
  FORMULA = 'FORMULA',
  EXAMPLE = 'EXAMPLE',
  EXERCISE = 'EXERCISE',
  INTERACTIVE = 'INTERACTIVE',
  BONUS = 'BONUS'
}

export interface SlideData {
  id: number;
  type: SlideType;
  title: string;
  content: React.ReactNode;
}