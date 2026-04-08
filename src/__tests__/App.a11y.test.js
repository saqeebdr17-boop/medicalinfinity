import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { renderWithAxe, axeConfig } from '../testUtils';
import App from '../App';

// Mock alert service
import '../__tests__/mocks/alertService';
import '../__tests__/mocks/mockAlerts';

// Mock sessionStorage for testing
const mockSessionStorage = {
    getItem: jest.fn(),
    setItem: jest.fn(),
    removeItem: jest.fn(),
    clear: jest.fn(),
};
Object.defineProperty(window, 'sessionStorage', {
    value: mockSessionStorage,
});

// Mock localStorage
const mockLocalStorage = {
    getItem: jest.fn(),
    setItem: jest.fn(),
    removeItem: jest.fn(),
    clear: jest.fn(),
};
Object.defineProperty(window, 'localStorage', {
    value: mockLocalStorage,
});

describe('Application Accessibility Tests', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        // Mock logged out state by default
        mockSessionStorage.getItem.mockReturnValue(null);
        mockLocalStorage.getItem.mockReturnValue(null);
    });

    it('should render the login page without accessibility violations', async () => {
        const { expectAxeToHaveNoViolations } = renderWithAxe(
            <BrowserRouter>
                <App />
            </BrowserRouter>,
            { axeOptions: axeConfig }
        );

        await expectAxeToHaveNoViolations();
    });

    it('should have a skip link for keyboard navigation', async () => {
        const { container } = renderWithAxe(
            <BrowserRouter>
                <App />
            </BrowserRouter>
        );

        const skipLink = container.querySelector('.skip-link');
        expect(skipLink).toBeInTheDocument();
        expect(skipLink).toHaveAttribute('href', '#main-content');
        expect(skipLink).toHaveTextContent('Skip to main content');
    });

    it('should have proper semantic structure', async () => {
        const { container } = renderWithAxe(
            <BrowserRouter>
                <App />
            </BrowserRouter>
        );

        // Check for main landmark
        const main = container.querySelector('main[role="main"]');
        expect(main).toBeInTheDocument();
        expect(main).toHaveAttribute('id', 'main-content');
    });

    it('should have proper heading hierarchy', async () => {
        const { container } = renderWithAxe(
            <BrowserRouter>
                <App />
            </BrowserRouter>
        );

        // Check that there are headings (h1 should be present)
        const headings = container.querySelectorAll('h1, h2, h3, h4, h5, h6');
        expect(headings.length).toBeGreaterThan(0);

        // Check for h1
        const h1 = container.querySelector('h1');
        expect(h1).toBeInTheDocument();
    });

    it('should have accessible form elements', async () => {
        const { container } = renderWithAxe(
            <BrowserRouter>
                <App />
            </BrowserRouter>
        );

        // Check for form elements
        const form = container.querySelector('form');
        expect(form).toBeInTheDocument();

        // Check that inputs have labels
        const inputs = container.querySelectorAll('input');
        inputs.forEach(input => {
            const id = input.getAttribute('id');
            if (id) {
                const label = container.querySelector(`label[for="${id}"]`);
                expect(label).toBeInTheDocument();
            }
        });
    });

    it('should have proper focus management', async () => {
        const { container } = renderWithAxe(
            <BrowserRouter>
                <App />
            </BrowserRouter>
        );

        // Check that interactive elements are focusable
        const interactiveElements = container.querySelectorAll('button, a, input, select, textarea');
        interactiveElements.forEach(element => {
            // Elements should be visible or have appropriate ARIA attributes
            const isHidden = element.getAttribute('aria-hidden') === 'true' ||
                element.classList.contains('sr-only') ||
                element.style.display === 'none';
            if (!isHidden) {
                expect(element).toBeVisible();
            }
        });
    });

    it('should handle logged-in user state without violations', async () => {
        // Mock logged-in state
        mockSessionStorage.getItem.mockReturnValue(
            JSON.stringify({ username: 'testuser', role: 'admin' })
        );

        const { expectAxeToHaveNoViolations } = renderWithAxe(
            <BrowserRouter>
                <App />
            </BrowserRouter>,
            { axeOptions: axeConfig }
        );

        await expectAxeToHaveNoViolations();
    });
});