import { Injectable, signal } from '@angular/core';
import { AR_TRANSLATIONS } from '../i18n/translations';

export type AppLanguage = 'en' | 'ar';

interface TranslationPair {
  pattern: RegExp;
  target: string;
}

@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly language = signal<AppLanguage>('en');
  private observer?: MutationObserver;
  private readonly translatedText = new WeakMap<Text, { source: string; translated: string }>();
  private readonly translatedAttributes = new WeakMap<
    Element,
    Map<string, { source: string; translated: string }>
  >();
  private readonly enToAr = this.createPairs(Object.entries(AR_TRANSLATIONS));

  constructor() {
    const savedLanguage =
      typeof localStorage !== 'undefined' ? localStorage.getItem('site-language') : null;
    this.language.set(savedLanguage === 'ar' ? 'ar' : 'en');
    this.updateDocumentLanguage(this.language());
  }

  start(root: HTMLElement): void {
    this.updateDocumentLanguage(this.language());

    this.observer?.disconnect();
    this.observer = new MutationObserver((records) => {
      for (const record of records) {
        if (record.type === 'characterData' && record.target.nodeType === Node.TEXT_NODE) {
          this.translateTextNode(record.target as Text);
        } else if (record.type === 'attributes' && record.target instanceof HTMLElement) {
          this.translateAttributes(record.target);
        } else {
          this.translateTree(record.target);
        }
      }
    });
    this.observer.observe(root, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['placeholder', 'aria-label', 'alt', 'title'],
    });
    this.translateTree(root);
  }

  toggleLanguage(): void {
    this.setLanguage(this.language() === 'en' ? 'ar' : 'en');
  }

  private setLanguage(language: AppLanguage, persist = true): void {
    this.language.set(language);
    this.updateDocumentLanguage(language);

    if (persist) {
      localStorage.setItem('site-language', language);
    }

    if (document.body) {
      this.translateTree(document.body);
    }
  }

  private updateDocumentLanguage(language: AppLanguage): void {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }

  private translateTree(root: Node): void {
    if (root.nodeType === Node.TEXT_NODE) {
      this.translateTextNode(root as Text);
      return;
    }

    if (!(root instanceof Element) || root.closest('[translate="no"]')) {
      return;
    }

    this.translateAttributes(root);
    root.querySelectorAll('*').forEach((element) => this.translateAttributes(element));
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node) {
      this.translateTextNode(node as Text);
      node = walker.nextNode();
    }
  }

  private translateTextNode(node: Text): void {
    if (node.parentElement?.closest('[translate="no"]')) {
      return;
    }

    const original = node.data;
    const trimmed = original.trim();
    if (!trimmed) {
      return;
    }

    const record = this.translatedText.get(node);
    if (this.language() === 'en') {
      if (record && trimmed === record.translated) {
        node.data = original.replace(trimmed, record.source);
      }
      this.translatedText.delete(node);
      return;
    }

    if (record && trimmed === record.translated) {
      return;
    }

    const translated = this.translateText(trimmed);
    if (translated !== trimmed) {
      const leadingWhitespace = original.match(/^\s*/)?.[0] ?? '';
      const trailingWhitespace = original.match(/\s*$/)?.[0] ?? '';
      this.translatedText.set(node, { source: trimmed, translated });
      node.data = `${leadingWhitespace}${translated}${trailingWhitespace}`;
    }
  }

  private translateAttributes(element: Element): void {
    if (element.closest('[translate="no"]')) {
      return;
    }

    for (const attribute of ['placeholder', 'aria-label', 'alt', 'title']) {
      const value = element.getAttribute(attribute);
      if (value) {
        let records = this.translatedAttributes.get(element);
        const record = records?.get(attribute);
        if (this.language() === 'en') {
          if (record && value === record.translated) {
            element.setAttribute(attribute, record.source);
          }
          records?.delete(attribute);
        } else if (!record || value !== record.translated) {
          const translated = this.translateText(value);
          if (translated !== value) {
            records ??= new Map();
            records.set(attribute, { source: value, translated });
            this.translatedAttributes.set(element, records);
            element.setAttribute(attribute, translated);
          }
        }
      }
    }
  }

  private translateText(value: string): string {
    let translated = value;

    for (const pair of this.enToAr) {
      translated = translated.replace(pair.pattern, pair.target);
    }

    return this.language() === 'ar' ? translated : value;
  }

  private createPairs(entries: [string, string][]): TranslationPair[] {
    return entries
      .sort(([first], [second]) => second.length - first.length)
      .map(([source, target]) => {
        const escaped = source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const startsWithWord = /^[\p{L}\p{N}]/u.test(source);
        const endsWithWord = /[\p{L}\p{N}]$/u.test(source);
        return {
          pattern: new RegExp(
            `${startsWithWord ? '(?<![\\p{L}\\p{N}])' : ''}${escaped}${endsWithWord ? '(?![\\p{L}\\p{N}])' : ''}`,
            'gu',
          ),
          target,
        };
      });
  }
}
