
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Signup from './pages/Signup'

const { mockNavigate } = vi.hoisted(() => ({
    mockNavigate: vi.fn()
}))

vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom')

    return {
        ...actual,
        useNavigate: () => mockNavigate
    }
})

describe('WatchOver Signup Page', () => {

    beforeEach(() => {
        localStorage.clear()
        mockNavigate.mockClear()
        vi.useFakeTimers()
    })

    afterEach(() => {
        cleanup()
        vi.runOnlyPendingTimers()
        vi.useRealTimers()
    })

    // TC01: Signup page rendering
    it('TC01 - should render signup page', () => {
        render(<MemoryRouter><Signup /></MemoryRouter>)

        expect(screen.getByText('Create an Account')).toBeInTheDocument()
        expect(screen.getByText(/Join WatchOver/i)).toBeInTheDocument()
    })

    // TC02: Name field
    it('TC02 - should display name input', () => {
        render(<MemoryRouter><Signup /></MemoryRouter>)

        expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument()
    })

    // TC03: Email field
    it('TC03 - should display email input', () => {
        render(<MemoryRouter><Signup /></MemoryRouter>)

        expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument()
    })

    // TC04: Password field
    it('TC04 - should display password input', () => {
        render(<MemoryRouter><Signup /></MemoryRouter>)

        expect(screen.getByLabelText(/^Password$/i)).toBeInTheDocument()
    })

    // TC05: Confirm password field
    it('TC05 - should display confirm password input', () => {
        render(<MemoryRouter><Signup /></MemoryRouter>)

        expect(screen.getByLabelText(/Confirm Password/i)).toBeInTheDocument()
    })

    // TC06: Password masking
    it('TC06 - should hide password characters', () => {
        render(<MemoryRouter><Signup /></MemoryRouter>)

        expect(screen.getByLabelText(/^Password$/i))
            .toHaveAttribute('type', 'password')

        expect(screen.getByLabelText(/Confirm Password/i))
            .toHaveAttribute('type', 'password')
    })

    // TC07: Input functionality
    it('TC07 - should accept user input', () => {
        render(<MemoryRouter><Signup /></MemoryRouter>)

        fireEvent.change(screen.getByLabelText(/Full Name/i), {
            target: { value: 'Navneet' }
        })

        fireEvent.change(screen.getByLabelText(/Email Address/i), {
            target: { value: 'test@gmail.com' }
        })

        expect(screen.getByLabelText(/Full Name/i)).toHaveValue('Navneet')
        expect(screen.getByLabelText(/Email Address/i)).toHaveValue('test@gmail.com')
    })

    // TC08: Empty form validation
    it('TC08 - should reject empty form', () => {
        render(<MemoryRouter><Signup /></MemoryRouter>)

        fireEvent.submit(
            screen.getByRole('button', { name: /Sign Up/i }).closest('form')
        )

        expect(screen.getByText('Please fill in all fields.'))
            .toBeInTheDocument()
    })

    // TC09: Password minimum length
    it('TC09 - should reject password shorter than 6 characters', () => {
        render(<MemoryRouter><Signup /></MemoryRouter>)

        fireEvent.change(screen.getByLabelText(/Full Name/i), {
            target: { value: 'Navneet' }
        })

        fireEvent.change(screen.getByLabelText(/Email Address/i), {
            target: { value: 'test@gmail.com' }
        })

        fireEvent.change(screen.getByLabelText(/^Password$/i), {
            target: { value: '12345' }
        })

        fireEvent.change(screen.getByLabelText(/Confirm Password/i), {
            target: { value: '12345' }
        })

        fireEvent.submit(
            screen.getByRole('button', { name: /Sign Up/i }).closest('form')
        )

        expect(screen.getByText(/Password must be at least 6 characters/i))
            .toBeInTheDocument()
    })

    // TC10: Password mismatch
    it('TC10 - should reject passwords that do not match', () => {
        render(<MemoryRouter><Signup /></MemoryRouter>)

        fireEvent.change(screen.getByLabelText(/Full Name/i), {
            target: { value: 'Navneet' }
        })

        fireEvent.change(screen.getByLabelText(/Email Address/i), {
            target: { value: 'test@gmail.com' }
        })

        fireEvent.change(screen.getByLabelText(/^Password$/i), {
            target: { value: 'Test@123' }
        })

        fireEvent.change(screen.getByLabelText(/Confirm Password/i), {
            target: { value: 'Wrong@123' }
        })

        fireEvent.submit(
            screen.getByRole('button', { name: /Sign Up/i }).closest('form')
        )

        expect(screen.getByText(/Passwords do not match/i))
            .toBeInTheDocument()
    })

    // TC11: Duplicate email
    it('TC11 - should reject an already registered email', () => {
        localStorage.setItem('watchover_users', JSON.stringify([
            { email: 'test@gmail.com', password: 'Old@123' }
        ]))

        render(<MemoryRouter><Signup /></MemoryRouter>)

        fireEvent.change(screen.getByLabelText(/Full Name/i), {
            target: { value: 'Navneet' }
        })

        fireEvent.change(screen.getByLabelText(/Email Address/i), {
            target: { value: 'TEST@gmail.com' }
        })

        fireEvent.change(screen.getByLabelText(/^Password$/i), {
            target: { value: 'New@123' }
        })

        fireEvent.change(screen.getByLabelText(/Confirm Password/i), {
            target: { value: 'New@123' }
        })

        fireEvent.submit(
            screen.getByRole('button', { name: /Sign Up/i }).closest('form')
        )

        expect(screen.getByText(/already exists/i))
            .toBeInTheDocument()
    })

    // TC12: Successful registration
    it('TC12 - should register a new user in localStorage', () => {
        render(<MemoryRouter><Signup /></MemoryRouter>)

        fireEvent.change(screen.getByLabelText(/Full Name/i), {
            target: { value: 'Navneet' }
        })

        fireEvent.change(screen.getByLabelText(/Email Address/i), {
            target: { value: 'test@gmail.com' }
        })

        fireEvent.change(screen.getByLabelText(/^Password$/i), {
            target: { value: 'Test@123' }
        })

        fireEvent.change(screen.getByLabelText(/Confirm Password/i), {
            target: { value: 'Test@123' }
        })

        fireEvent.submit(
            screen.getByRole('button', { name: /Sign Up/i }).closest('form')
        )

        const users = JSON.parse(localStorage.getItem('watchover_users'))

        expect(users).toHaveLength(1)
        expect(users[0].name).toBe('Navneet')
        expect(users[0].email).toBe('test@gmail.com')
        expect(users[0].password).toBe('Test@123')
        expect(screen.getByText(/Account created and saved/i))
            .toBeInTheDocument()
    })

    // TC13: Name trimming
    it('TC13 - should remove extra spaces from name', () => {
        render(<MemoryRouter><Signup /></MemoryRouter>)

        fireEvent.change(screen.getByLabelText(/Full Name/i), {
            target: { value: '  Navneet  ' }
        })

        fireEvent.change(screen.getByLabelText(/Email Address/i), {
            target: { value: 'test@gmail.com' }
        })

        fireEvent.change(screen.getByLabelText(/^Password$/i), {
            target: { value: 'Test@123' }
        })

        fireEvent.change(screen.getByLabelText(/Confirm Password/i), {
            target: { value: 'Test@123' }
        })

        fireEvent.submit(
            screen.getByRole('button', { name: /Sign Up/i }).closest('form')
        )

        const users = JSON.parse(localStorage.getItem('watchover_users'))

        expect(users[0].name).toBe('Navneet')
    })

    // TC14: Email lowercase conversion
    it('TC14 - should convert email into lowercase', () => {
        render(<MemoryRouter><Signup /></MemoryRouter>)

        fireEvent.change(screen.getByLabelText(/Full Name/i), {
            target: { value: 'Navneet' }
        })

        fireEvent.change(screen.getByLabelText(/Email Address/i), {
            target: { value: 'TEST@GMAIL.COM' }
        })

        fireEvent.change(screen.getByLabelText(/^Password$/i), {
            target: { value: 'Test@123' }
        })

        fireEvent.change(screen.getByLabelText(/Confirm Password/i), {
            target: { value: 'Test@123' }
        })

        fireEvent.submit(
            screen.getByRole('button', { name: /Sign Up/i }).closest('form')
        )

        const users = JSON.parse(localStorage.getItem('watchover_users'))

        expect(users[0].email).toBe('test@gmail.com')
    })

    // TC15: Navigation to login
    it('TC15 - should navigate to login after successful signup', () => {
        render(<MemoryRouter><Signup /></MemoryRouter>)

        fireEvent.change(screen.getByLabelText(/Full Name/i), {
            target: { value: 'Navneet' }
        })

        fireEvent.change(screen.getByLabelText(/Email Address/i), {
            target: { value: 'test@gmail.com' }
        })

        fireEvent.change(screen.getByLabelText(/^Password$/i), {
            target: { value: 'Test@123' }
        })

        fireEvent.change(screen.getByLabelText(/Confirm Password/i), {
            target: { value: 'Test@123' }
        })

        fireEvent.submit(
            screen.getByRole('button', { name: /Sign Up/i }).closest('form')
        )

        vi.advanceTimersByTime(1200)

        expect(mockNavigate).toHaveBeenCalledWith('/login')
    })

    // TC16: Login link
    it('TC16 - should display login link', () => {
        render(<MemoryRouter><Signup /></MemoryRouter>)

        expect(screen.getByRole('link', { name: /Log In/i }))
            .toHaveAttribute('href', '/login')
    })
})

