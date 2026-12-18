import { act, renderHook } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { useThemeCss } from '@utils/theme';

function renderThemeHook(initialValue?: string) {
  return renderHook(() => useThemeCss(initialValue));
}

describe('useThemeCss', () => {
  test('sem tema salvo, aplica o tema inicial no body e salva no localStorage', () => {
    const { result } = renderThemeHook('dark');
    expect(result.current[0]).toBe('dark');
    expect(document.body.classList.contains('dark')).toBe(true);
    expect(localStorage.getItem('theme')).toBe('dark');
  });

  test('o tema salvo no localStorage tem prioridade sobre o inicial', () => {
    localStorage.setItem('theme', 'light');
    const { result } = renderThemeHook('dark');
    expect(result.current[0]).toBe('light');
    expect(document.body.className).toBe('light');
  });

  test('trocar o tema remove a classe anterior do body', () => {
    const { result } = renderThemeHook('dark');
    act(() => result.current[1]('light'));
    expect(document.body.className).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');
  });
});
