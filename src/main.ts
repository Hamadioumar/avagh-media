import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient } from '@angular/common/http';
import { ThemeService } from './app/services/theme';
import { readSavedLanguage } from './app/services/language.service';
import 'zone.js';

// Initialize theme before app starts to prevent FOUC (Flash of Unstyled Content)
const initializeTheme = async () => {
  const themeService = new ThemeService(document);
  await themeService.initializeTheme();
};

// Apply the persisted language to <html> before bootstrap, for the same reason:
// otherwise Arabic users see one frame of LTR layout before Angular flips it.
const initializeLanguage = () => {
  const lang = readSavedLanguage() ?? 'ar';
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
};

initializeTheme().then(() => {
  initializeLanguage();
  bootstrapApplication(App, {
    providers: [provideAnimations(), provideHttpClient()],
  }).catch((err) => console.error(err));
});
