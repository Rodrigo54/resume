import { act, renderHook } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { useLocalStore } from '@utils/local-storage';

// Cada teste usa uma chave própria: o store$ é compartilhado e repete o último evento a quem se inscreve
describe('useLocalStore', () => {
  test('lê o valor já salvo no localStorage', () => {
    localStorage.setItem('saved-key', 'saved');
    const { result } = renderHook(() => useLocalStore('saved-key'));
    expect(result.current[0]).toBe('saved');
  });

  test('ao definir um valor, grava no localStorage e atualiza o estado', () => {
    const { result } = renderHook(() => useLocalStore('set-key'));
    act(() => result.current[1]('new'));
    expect(localStorage.getItem('set-key')).toBe('new');
    expect(result.current[0]).toBe('new');
    expect(result.current[2]).toEqual({ key: 'set-key', oldValue: null, newValue: 'new' });
  });

  test('sincroniza hooks com a mesma chave e ignora as outras chaves', () => {
    const writer = renderHook(() => useLocalStore('shared-key'));
    const reader = renderHook(() => useLocalStore('shared-key'));
    const other = renderHook(() => useLocalStore('other-key'));
    act(() => writer.result.current[1]('synced'));
    expect(reader.result.current[0]).toBe('synced');
    expect(other.result.current[0]).toBeNull();
  });
});
