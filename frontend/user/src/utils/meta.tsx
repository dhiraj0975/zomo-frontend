// Libraries
import { useEffect, useState } from 'react';

// Utils
import { NULL } from '@common/constants/defaults';

const metaTitle = 'Zomo Health';
const metaDescription =
  'Experience Zomo Health’s physician-integrated employee wellness programs for measurable health and productivity gains at your workplace.';

export default function SeoMeta({
  title,
  description = metaDescription,
  brand = metaTitle,
}: {
  title: string;
  description?: string;
  brand?: string;
}) {
  const [themeColor, setThemeColor] = useState('#f1f7f8');

  useEffect(() => {
    if (typeof document === 'undefined' || !title) return;

    // Build full title safely
    const fullTitle = title ? `${title} – ${brand}` : brand;
    document.title = fullTitle;

    // --- Update description meta ---
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    // --- Update theme color ---
    let metaTheme = document.querySelector('meta[name="theme-color"]');
    if (!metaTheme) {
      metaTheme = document.createElement('meta');
      metaTheme.setAttribute('name', 'theme-color');
      document.head.appendChild(metaTheme);
    }
    metaTheme.setAttribute('content', themeColor);
  }, [title, description, themeColor, brand]);

  useEffect(() => {
    const color = getComputedStyle(document.body).getPropertyValue(
      '--body-background-color'
    );
    if (color) setThemeColor(color.trim());
  }, []);

  return NULL;
}
