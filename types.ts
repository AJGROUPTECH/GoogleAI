import React from 'react';

export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  demoUrl?: string;
  isAiPowered?: boolean;
}

export interface Skill {
  name: string;
  level: string;
  icon?: React.ReactNode;
}

export interface NavItem {
  label: string;
  href: string;
}