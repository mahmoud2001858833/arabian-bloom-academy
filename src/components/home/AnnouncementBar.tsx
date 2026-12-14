import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useLanguage } from '@/i18n/LanguageContext';

const AnnouncementBar = () => {
  const { language } = useLanguage();
  const [texts, setTexts] = useState<Record<string, string>>({});
  const [active, setActive] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const { data: activeData } = await supabase.from('site_settings').select('value').eq('key', 'announcement_bar_active').single();
      if (activeData?.value === 'true') setActive(true);

      // Fetch all language versions
      const keys = ['announcement_bar_text', 'announcement_bar_text_en', 'announcement_bar_text_fr', 'announcement_bar_text_ms', 'announcement_bar_text_ur', 'announcement_bar_text_id'];
      const { data } = await supabase.from('site_settings').select('key, value').in('key', keys);
      if (data) {
        const map: Record<string, string> = {};
        data.forEach(d => {
          if (d.key === 'announcement_bar_text') map['ar'] = d.value || '';
          else {
            const lang = d.key.replace('announcement_bar_text_', '');
            map[lang] = d.value || '';
          }
        });
        setTexts(map);
      }
    };
    fetchData();
  }, []);

  const displayText = texts[language] || texts['ar'] || '';

  if (!active || !displayText) return null;

  return (
    <div className="bg-sidebar text-sidebar-foreground px-4 py-3 relative shadow-sm">
      <p className="max-w-4xl mx-auto text-center text-sm sm:text-base font-bold leading-relaxed break-words">
        <span className="text-sidebar-primary me-2" aria-hidden="true">۞</span>
        {displayText}
      </p>
    </div>
  );
};

export default AnnouncementBar;
