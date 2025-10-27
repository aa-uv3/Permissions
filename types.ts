// FIX: Import `React` to resolve the `React.ReactNode` type.
import React from 'react';

export type Permission = 'الموقع الجغرافي' | 'الكاميرا' | 'الميكروفون' | 'الصور' | 'جهات الاتصال';

export interface Challenge {
  id: string;
  appName: string;
  appIcon: React.ReactNode;
  permissions: Permission[];
  correctPermissions: Permission[];
  explanation: string;
  risk: string;
}

export type Page = 'intro' | 'challenge_0' | 'challenge_1' | 'challenge_2' | 'results';