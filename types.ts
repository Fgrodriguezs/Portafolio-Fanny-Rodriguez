import React from 'react';

export interface Project {
  id: string;
  title: string;
  problem: string;
  solution: string;
  impact: string;
  tags: string[];
  imageUrl?: string;
}

export interface ServiceItem {
  category: string;
  items: string[];
  iconKey: string; // Key to map to an icon in the component
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  isScreenshot?: boolean;
}

export interface Skill {
  category: string;
  items: string;
  iconKey: string;
}

export interface AboutData {
  bio: string[];
  projectTypes: string[];
  skills: Skill[];
}