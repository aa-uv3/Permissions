
import React from 'react';
import type { Challenge, Permission } from './types';

export const PermissionIcon: React.FC<{ permission: Permission, className?: string }> = ({ permission, className = 'w-6 h-6' }) => {
  const icons: Record<Permission, React.ReactNode> = {
    'الموقع الجغرافي': (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    'الكاميرا': (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    'الميكروفون': (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
      </svg>
    ),
    'الصور': (
       <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    'جهات الاتصال': (
       <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    )
  };
  return icons[permission] || null;
};

export const CHALLENGES: Challenge[] = [
  {
    id: 'google_maps',
    appName: 'Google Maps',
    appIcon: <PermissionIcon permission="الموقع الجغرافي" className="w-16 h-16 text-[#FF6A3B]" />,
    permissions: ['الموقع الجغرافي', 'الكاميرا', 'الميكروفون', 'الصور', 'جهات الاتصال'],
    correctPermissions: ['الموقع الجغرافي'],
    explanation: "Google Maps يحتاج موقعك فقط لتقديم خدمات الملاحة والخرائط. فتح باقي الأذونات يسمح له بجمع بيانات لا علاقة لها بوظيفته الأساسية.",
    risk: "المخاطر المحتملة: تسجيل صوتي أو التقاط صور في الخلفية، تحليل موقعك وربطه ببياناتك الشخصية، والوصول إلى جهات اتصالك."
  },
  {
    id: 'zoom',
    appName: 'Zoom',
    appIcon: <PermissionIcon permission="الكاميرا" className="w-16 h-16 text-[#FF6A3B]" />,
    permissions: ['الكاميرا', 'الميكروفون', 'الموقع الجغرافي', 'جهات الاتصال'],
    correctPermissions: ['الكاميرا', 'الميكروفون'],
    explanation: "Zoom يحتاج الكاميرا والميكروفون فقط لإجراء المكالمات الفيديو. منح أذونات إضافية يعطيه وصولاً لبيانات شخصية لا علاقة لها بالاجتماعات.",
    risk: "المخاطر المحتملة: تحليل علاقاتك وجهات اتصالك، تتبع موقعك أثناء الاجتماعات، والوصول لملفاتك الشخصية."
  },
  {
    id: 'google_drive',
    appName: 'Google Drive',
    appIcon: (
        <svg className="w-16 h-16" viewBox="0 0 24 24">
            <path fill="#6C3FC6" d="M7.71 4.71L1.71 16.71a1 1 0 0 0 .87 1.58H14l-4.01-6.99z" />
            <path fill="#FF6A3B" d="M16.29 4.71L10.29 16.71a1 1 0 0 0 .87 1.58H21.42a1 1 0 0 0 .87-1.29L16.29 4.71z" />
            <path fill="#C04277" d="M9.42 18h5.16L12 22l-2.58-4z" />
        </svg>
    ),
    permissions: ['الصور', 'الكاميرا', 'الميكروفون', 'جهات الاتصال', 'الموقع الجغرافي'],
    correctPermissions: ['الصور'],
    explanation: "Google Drive يحتاج فقط الوصول إلى الصور والملفات لتخزينها أو عرضها. فتح أذونات مثل الكاميرا أو الموقع أو جهات الاتصال يُعتبر مفرطًا، وقد يسمح بجمع بيانات لا علاقة لها بوظيفته.",
    risk: "المخاطر المحتملة: الوصول إلى الكاميرا والميكروفون في الخلفية، تتبع موقعك، والوصول إلى جهات اتصالك دون داعٍ."
  }
];
