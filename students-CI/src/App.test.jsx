// Тесты для генератора градиентов (Vitest + Testing Library).
// Запуск: npm test
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import App from './App.jsx';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('Генератор градиентов', () => {
  it('показывает заголовок, начальные цвета и CSS градиента', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Генератор градиентов' })).toBeTruthy();
    expect(screen.getByTestId('color-1').textContent).toBe('#ff6b6b');
    expect(screen.getByTestId('color-2').textContent).toBe('#4ecdc4');
    expect(screen.getByTestId('gradient-css').textContent).toBe(
      'linear-gradient(135deg, #ff6b6b, #4ecdc4)'
    );
  });

  it('отображает тот же градиент на превью', () => {
    render(<App />);

    const preview = screen.getByTestId('preview');

    // jsdom нормализует hex-цвета в rgb() при чтении style
    expect(preview.style.background).toBe(
      'linear-gradient(135deg, rgb(255, 107, 107), rgb(78, 205, 196))'
    );
  });

  it('по кнопке «Новый градиент» генерирует новые цвета и угол', () => {
    vi.spyOn(Math, 'random')
      .mockReturnValueOnce(0.1)   // цвет 1 → #199999
      .mockReturnValueOnce(0.5)   // цвет 2 → #7fffff
      .mockReturnValueOnce(0.25); // угол → 90

    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Новый градиент' }));

    expect(screen.getByTestId('color-1').textContent).toBe('#199999');
    expect(screen.getByTestId('color-2').textContent).toBe('#7fffff');
    expect(screen.getByTestId('gradient-css').textContent).toBe(
      'linear-gradient(90deg, #199999, #7fffff)'
    );
  });

  it('каждое нажатие кнопки обновляет градиент', () => {
    vi.spyOn(Math, 'random')
      .mockReturnValueOnce(0.1)
      .mockReturnValueOnce(0.2)
      .mockReturnValueOnce(0.05)
      .mockReturnValueOnce(0.9)
      .mockReturnValueOnce(0.8)
      .mockReturnValueOnce(0.75);

    render(<App />);
    const button = screen.getByRole('button', { name: 'Новый градиент' });

    fireEvent.click(button);
    const firstGradient = screen.getByTestId('gradient-css').textContent;

    fireEvent.click(button);
    const secondGradient = screen.getByTestId('gradient-css').textContent;

    expect(firstGradient).not.toBe(secondGradient);
    expect(secondGradient).toBe(
      'linear-gradient(270deg, #e66665, #cccccc)'
    );
  });
});
