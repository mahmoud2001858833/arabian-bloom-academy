import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut, LayoutDashboard, ChevronDown, MessageCircle, Home, BookOpen, ClipboardCheck, Library, Gift, FileText, Star, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/i18n/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import logoAsset from '@/assets/najat-logo.png.asset.json';
const logo = logoAsset.url;

const WHATSAPP_NUMBER = "962799431399";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, isAdmin, signOut } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const navLinks = [
    { href: '/', label: t('nav.home'), icon: Home },
    { href: '/courses', label: t('nav.courses'), icon: BookOpen },
    { href: '/exams', label: t('nav.exams'), icon: ClipboardCheck },
    { href: '/books', label: t('nav.books'), icon: Library },
    { href: '/offers', label: t('nav.offers'), icon: Gift },
    { href: '/blog', label: t('nav.blog'), icon: FileText },
    { href: '/reviews', label: t('reviews.reviews'), icon: Star },
    { href: '/about', label: t('nav.about'), icon: Info },
  ];

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 bg-background/95 backdrop-blur-2xl border-b border-primary/15 shadow-lg shadow-primary/5">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img src={logo} alt="منصة العربية" className="h-[88px] w-auto max-w-[180px] object-contain transition-all duration-500 group-hover:scale-110 group-hover:drop-shadow-lg" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="relative text-foreground/80 hover:text-primary transition-colors font-semibold text-base group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-primary group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* Auth Buttons / User Menu */}
          <div className="hidden xl:flex items-center gap-4">
            {/* WhatsApp Contact Button */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-all hover:scale-110"
              title={t('nav.contactUs')}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </a>
            
            <LanguageSwitcher />
            
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative flex items-center gap-3 h-12 px-4 rounded-xl hover:bg-primary/5">
                    <Avatar className="h-9 w-9 border-2 border-primary/20">
                      <AvatarImage src={user.user_metadata?.avatar_url} />
                      <AvatarFallback className="bg-gradient-primary text-white font-bold">
                        {user.email?.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-semibold">{user.user_metadata?.full_name || t('nav.user')}</span>
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 bg-white border shadow-xl rounded-xl p-2 z-50" align="end">
                  <div className="px-3 py-2 mb-2">
                    <p className="font-semibold">{user.user_metadata?.full_name || t('nav.user')}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to={isAdmin ? '/admin' : '/dashboard'} className="cursor-pointer rounded-lg">
                      <LayoutDashboard className="ml-2 h-4 w-4" />
                      {isAdmin ? t('nav.adminDashboard') : t('nav.dashboard')}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/profile" className="cursor-pointer rounded-lg">
                      <User className="ml-2 h-4 w-4" />
                      {t('nav.profile')}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onSelect={() => {
                      setTimeout(() => handleSignOut(), 0);
                    }}
                    className="cursor-pointer text-destructive rounded-lg"
                  >
                    <LogOut className="ml-2 h-4 w-4" />
                    {t('nav.logout')}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Button variant="ghost" className="font-semibold text-lg hover:text-accent" asChild>
                  <Link to="/auth">{t('nav.login')}</Link>
                </Button>
                <Button className="rounded-xl px-6 font-bold" asChild>
                  <Link to="/auth?tab=signup">{t('nav.signup')}</Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="xl:hidden rounded-lg hover:bg-primary/5 hover:text-primary"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div id="mobile-navigation" className="xl:hidden py-3 border-t border-primary/10 max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain">
            <div className="flex flex-col gap-1">
              {/* Language Switcher for Mobile */}
              <div className="px-3 pb-3 mb-2 border-b border-primary/10">
                <LanguageSwitcher />
              </div>
              
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="flex items-center gap-3 text-foreground hover:text-primary transition-colors font-semibold min-h-10 py-2 px-3 rounded-lg hover:bg-primary/5"
                  onClick={() => setIsOpen(false)}
                >
                  <link.icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {link.label}
                </Link>
              ))}
              <div className="border-t border-primary/10 mt-2 pt-2">
              {user ? (
                <>
                  <Link
                    to={isAdmin ? '/admin' : '/dashboard'}
                    className="flex items-center gap-3 text-foreground hover:text-primary transition-colors font-semibold min-h-10 py-2 px-3 rounded-lg hover:bg-primary/5"
                    onClick={() => setIsOpen(false)}
                  >
                    {isAdmin ? t('nav.adminDashboard') : t('nav.dashboard')}
                  </Link>
                  <Button variant="ghost"
                    onClick={() => {
                      handleSignOut();
                      setIsOpen(false);
                    }}
                    className="text-destructive hover:text-destructive/80 transition-colors font-semibold py-3 px-4 rounded-xl hover:bg-destructive/5 text-right"
                  >
                    {t('nav.logout')}
                  </Button>
                </>
              ) : (
                <div className="flex flex-col gap-3 pt-4 border-t border-accent/20">
                  <Button variant="outline" className="rounded-lg border-primary/40 bg-background text-primary hover:bg-primary/10 hover:text-primary" asChild>
                    <Link to="/auth" onClick={() => setIsOpen(false)}>
                      {t('nav.login')}
                    </Link>
                  </Button>
                  <Button className="rounded-xl" asChild>
                    <Link to="/auth?tab=signup" onClick={() => setIsOpen(false)}>
                      {t('nav.signup')}
                    </Link>
                  </Button>
                </div>
              )}
              </div>
              <Button asChild className="mt-3 bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)}>
                  <MessageCircle className="h-5 w-5" />{t('nav.contactUs')}
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
