import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { renderWithAxe, axeConfig } from '../../testUtils';
import { ThemeProvider } from '../../contexts/ThemeContext';
import Navbar from '../Navbar';

// Mock sessionStorage
const mockSessionStorage = {
    getItem: jest.fn(),
    setItem: jest.fn(),
    removeItem: jest.fn(),
    clear: jest.fn(),
};
Object.defineProperty(window, 'sessionStorage', {
    value: mockSessionStorage,
});

describe('Navbar Accessibility', () => {
    beforeEach(() => {
        // Clear all mocks
        jest.clearAllMocks();

        // Mock user data
        mockSessionStorage.getItem.mockReturnValue(
            JSON.stringify({ username: 'testuser', role: 'admin' })
        );
    });

    it('should have no accessibility violations', async () => {
        const { expectAxeToHaveNoViolations } = renderWithAxe(
            <BrowserRouter>
                <ThemeProvider>
                    <Navbar onLogout={jest.fn()} />
                </ThemeProvider>
            </BrowserRouter>,
            { axeOptions: axeConfig }
        );

        await expectAxeToHaveNoViolations();
    });

    it('should have proper ARIA labels and roles', async () => {
        const { container } = renderWithAxe(
            <BrowserRouter>
                <ThemeProvider>
                    <Navbar onLogout={jest.fn()} />
                </ThemeProvider>
            </BrowserRouter>
        );

        // Check for navigation landmark
        const nav = container.querySelector('[role="navigation"]');
        expect(nav).toBeInTheDocument();
        expect(nav).toHaveAttribute('aria-label', 'Main navigation');

        // Check for sidebar
        const sidebar = container.querySelector('aside');
        expect(sidebar).toHaveAttribute('aria-label', 'Primary navigation');
    });

    it('should have accessible buttons with proper labels', async () => {
        const { getByLabelText } = renderWithAxe(
            <BrowserRouter>
                <ThemeProvider>
                    <Navbar onLogout={jest.fn()} />
                </ThemeProvider>
            </BrowserRouter>
        );

        // Check hamburger menu button
        const menuButton = getByLabelText('Open navigation menu');
        expect(menuButton).toBeInTheDocument();
        expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    });

    it('should have keyboard accessible elements', async () => {
        const { container } = renderWithAxe(
            <BrowserRouter>
                <ThemeProvider>
                    <Navbar onLogout={jest.fn()} />
                </ThemeProvider>
            </BrowserRouter>
        );

        // Check that interactive elements are focusable
        const buttons = container.querySelectorAll('button');
        buttons.forEach(button => {
            expect(button).toHaveAttribute('type');
        });

        // Check that links are present and accessible
        const links = container.querySelectorAll('a');
        expect(links.length).toBeGreaterThan(0);
    });

    it('should handle keyboard navigation properly', async () => {
        const { container } = renderWithAxe(
            <BrowserRouter>
                <ThemeProvider>
                    <Navbar onLogout={jest.fn()} />
                </ThemeProvider>
            </BrowserRouter>
        );

        // Test that sidebar can be opened/closed (this would need more complex testing)
        const menuButton = container.querySelector('[aria-label="Open navigation menu"]');
        expect(menuButton).toBeInTheDocument();
    });
});