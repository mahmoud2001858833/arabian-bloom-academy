import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Play, Gift } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/i18n/LanguageContext';
import { supabase } from '@/integrations/supabase/client';

const HeroSection = () => {
  const { t } = useLanguage();
  const [hasIntroVideo, setHasIntroVideo] = useState(false);

  useEffect(() => {
    const fetchIntroVideo = async () => {
      const { data } = await supabase.from('site_settings').select('value').eq('key', 'intro_video_url').single();
      setHasIntroVideo(Boolean(data?.value));
    };
    fetchIntroVideo();
  }, []);

  return (
    <section className="relative bg-background border-b border-primary/15">
      <div className="container mx-auto px-4 py-6 sm:py-14 lg:py-20">
        <div className="max-w-4xl mx-auto text-center space-y-4 sm:space-y-6">
          <div className="flex flex-wrap justify-center items-center gap-2 text-primary font-bold">
            <span className="text-2xl">{t('home.platformName')}</span>
            <span aria-hidden="true">۞</span>
            <span>{t('home.platformBadge')}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight break-words">
            {t('home.masterArabic')}{' '}
            <span className="text-primary">{t('home.arabic')}</span>
          </h1>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-muted-foreground">
            {t('home.professionalWay')} <span className="text-primary">{t('home.professional')}</span> {t('home.andInnovative')}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {t('home.heroDescription')}
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 flex-wrap">
            <Button size="lg" className="h-auto min-h-12 whitespace-normal bg-primary text-primary-foreground hover:bg-primary/90 text-base px-6 py-3 rounded-lg font-bold" asChild>
              <Link to="/courses"><BookOpen className="h-5 w-5" />{t('home.browseCourses')}</Link>
            </Button>
            <Button size="lg" variant="gold" className="h-auto min-h-12 whitespace-normal text-base px-6 py-3 rounded-lg" asChild>
              <Link to="/offers"><Gift className="h-5 w-5" />{t('offers.title')}</Link>
            </Button>
            {hasIntroVideo && (
              <Button size="lg" variant="outline" className="h-auto min-h-12 whitespace-normal text-base px-6 py-3 rounded-lg font-bold border-primary/40 bg-background text-primary hover:bg-primary/10 hover:text-primary hover:border-primary" asChild>
                <Link to="/intro-video"><Play className="h-5 w-5" />{t('home.watchIntroVideo')}</Link>
              </Button>
            )}
          </div>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 pt-2 text-sm text-muted-foreground">
            {[t('home.certifiedCertificates'), t('home.interactiveContent'), t('home.highQuality'), t('home.readingDifficulties')].map((text, index) => (
              <span key={index} className="inline-flex items-center gap-2"><span className="text-primary" aria-hidden="true">۞</span>{text}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
