import React from 'react';

export interface Language {
  code: string;
  name: string;
  flag: string;
}

export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}
