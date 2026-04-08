import { axe, toHaveNoViolations } from 'jest-axe';
import { render } from '@testing-library/react';

// Add jest-axe matchers
expect.extend(toHaveNoViolations);

/**
 * Custom render function that includes axe-core testing
 * @param {ReactElement} ui - The React element to render
 * @param {Object} options - Options for render and axe
 * @returns {Object} - Render result with additional axe testing methods
 */
export function renderWithAxe(ui, options = {}) {
    const { axeOptions = {}, ...renderOptions } = options;
    const result = render(ui, renderOptions);

    const axeTest = async () => {
        const results = await axe(result.container, axeOptions);
        return results;
    };

    const expectAxeToHaveNoViolations = async () => {
        const results = await axeTest();
        expect(results).toHaveNoViolations();
    };

    return {
        ...result,
        axe: axeTest,
        expectAxeToHaveNoViolations,
    };
}

/**
 * Test accessibility of a component
 * @param {ReactElement} component - The component to test
 * @param {Object} options - Options for axe and render
 */
export const testAccessibility = async (component, options = {}) => {
    const { axeOptions = {}, renderOptions = {} } = options;
    const { axe } = renderWithAxe(component, renderOptions);

    const results = await axe();
    expect(results).toHaveNoViolations();

    return results;
};

/**
 * Common axe configuration for healthcare application
 */
export const axeConfig = {
    rules: {
        // Enable all rules for comprehensive testing
        'color-contrast': { enabled: true },
        'button-name': { enabled: true },
        'image-alt': { enabled: true },
        'link-name': { enabled: true },
        'heading-order': { enabled: true },
        'page-has-heading-one': { enabled: true },
        'region': { enabled: true },
    },
};

/**
 * Export axe for direct access if needed
 */
export { axe };