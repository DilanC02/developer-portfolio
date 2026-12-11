import { InjectionToken } from '@angular/core';

export type MailtoNavigator = (url: string) => void;

export const MAILTO_NAVIGATOR = new InjectionToken<MailtoNavigator>('MAILTO_NAVIGATOR', {
  providedIn: 'root',
  factory: () => (url: string) => {
    window.location.href = url;
  },
});
