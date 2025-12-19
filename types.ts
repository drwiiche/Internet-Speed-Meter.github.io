
import React from 'react';

export interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface SpeedData {
  time: string;
  download: number;
  upload: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}
