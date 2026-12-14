DROP POLICY IF EXISTS "Anyone can read site settings" ON public.site_settings;
CREATE POLICY "Anyone can read public site settings" ON public.site_settings
FOR SELECT TO anon, authenticated
USING (key LIKE 'announcement_bar_%' OR key LIKE 'intro_video%' OR key = 'platform_email');
CREATE POLICY "Admins can read all site settings" ON public.site_settings
FOR SELECT TO authenticated
USING ((select public.has_role((select auth.uid()), 'admin')));