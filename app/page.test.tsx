import { expect, test, vi } from 'vitest'
import { render } from '@testing-library/react'
import Home from './page'
import DBMock from './db.json';

vi.mock('node-fetch', () => ({
    default: vi.fn(() =>
        Promise.resolve({
            json: () => Promise.resolve(DBMock),
            ok: true,
            status: 200,
        })
    ),
}));

test('Page', () => {
  render(<Home />)
});

test('Fetch mocked data', async () => {
    const { default: fetch } = await import('node-fetch');
    const response = await fetch(process.env.NEXT_PUBLIC_API_URL + '/characters');
    const data = await response.json();
    expect(data).toEqual(DBMock);
});