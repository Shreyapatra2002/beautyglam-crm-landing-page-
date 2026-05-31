/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface FeatureCard {
  id: string;
  iconName: string;
  title: string;
  description: string;
  badge?: string;
}

export interface Testimonial {
  name: string;
  role: string;
  salonName: string;
  quote: string;
  avatarUrl: string;
  highlightText: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export type DemoTab = 'overview' | 'appointments' | 'loyalty' | 'leads' | 'integrations';
