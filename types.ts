import React from 'react';

export interface ServiceInsight {
  title: string;
  description: string;
  stats: { label: string; value: string }[];
  trendingList: string[];
}

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: React.ReactNode;
  image: string;
  features: string[];
  insights?: ServiceInsight;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  avatar: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  type: string;
  message: string;
}

export interface Industry {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  keyRoles: string[];
  icon: React.ReactNode;
  image: string;
}

export enum PageState {
  HOME = 'HOME',
  SERVICE_DETAIL = 'SERVICE_DETAIL'
}