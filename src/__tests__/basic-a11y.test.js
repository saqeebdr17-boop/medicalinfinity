import React from 'react';
import { renderWithAxe, axeConfig } from '../testUtils';

describe('Basic Accessibility Tests', () => {
    it('should test a simple accessible component', async () => {
        const TestComponent = () => (
            <div>
                <h1>Test Heading</h1>
                <button type="button" aria-label="Test button">Click me</button>
                <label htmlFor="test-input">Test Input</label>
                <input id="test-input" type="text" />
            </div>
        );

        const { expectAxeToHaveNoViolations } = renderWithAxe(
            <TestComponent />,
            { axeOptions: axeConfig }
        );

        await expectAxeToHaveNoViolations();
    });

    it('should detect accessibility violations', async () => {
        const BadComponent = () => (
            <div>
                <button>Button without type</button>
                <input placeholder="Input without label" />
            </div>
        );

        const { axe } = renderWithAxe(<BadComponent />, { axeOptions: axeConfig });
        const results = await axe();

        // Should have violations
        expect(results.violations.length).toBeGreaterThan(0);
    });
});