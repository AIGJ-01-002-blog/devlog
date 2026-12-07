import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'

const auth = { me: null as unknown, loading: true }
vi.mock('../lib/auth', () => ({ useAuth: () => auth, loginPath: (p: string) => `/login?next=${p}` }))
vi.mock('../lib/api', () => ({ api: () => new Promise(() => {}), takeInitialData: () => null }))

import { HomePage } from './HomePage'

afterEach(cleanup)

describe('홈 소개와 첫 화면 밀림', () => {
  it('로그인 확인을 기다리는 동안에도 소개를 그려, 확인 뒤 목록이 밀리지 않는다', () => {
    auth.me = null; auth.loading = true
    render(<HomePage />)
    expect(screen.getByRole('region', { name: 'devlog 소개' })).toBeTruthy()
  })
  it('로그인한 사람에게는 소개를 보이지 않는다', () => {
    auth.me = { authenticated: true }; auth.loading = false
    render(<HomePage />)
    expect(screen.queryByRole('region', { name: 'devlog 소개' })).toBeNull()
  })
})
