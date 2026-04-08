# Accessibility Testing with axe-core

This project includes comprehensive accessibility testing using axe-core to ensure WCAG 2.1 AA compliance.

## Setup

The accessibility testing setup includes:
- **axe-core**: Core accessibility testing engine
- **@axe-core/react**: React integration for axe-core
- **jest-axe**: Jest matchers for accessibility assertions
- **React Testing Library**: Component testing utilities

## Running Tests

### Run all tests including accessibility tests
```bash
npm test
```

### Run only accessibility tests
```bash
npm run test:a11y
```

### Run tests with coverage
```bash
npm run test:coverage
```

### Run tests in watch mode
```bash
npm run test:watch
```

## Writing Accessibility Tests

### Basic Component Test with axe-core

```javascript
import { renderWithAxe, axeConfig } from '../testUtils';
import MyComponent from './MyComponent';

describe('MyComponent Accessibility', () => {
  it('should have no accessibility violations', async () => {
    const { expectAxeToHaveNoViolations } = renderWithAxe(
      <MyComponent />,
      { axeOptions: axeConfig }
    );

    await expectAxeToHaveNoViolations();
  });
});
```

### Custom axe Configuration

```javascript
const customAxeConfig = {
  rules: {
    'color-contrast': { enabled: false }, // Skip color contrast for now
    'button-name': { enabled: true },
    // ... other rules
  }
};
```

## Test Utilities

### `renderWithAxe(ui, options)`

Enhanced render function that includes axe-core testing methods.

**Parameters:**
- `ui`: React element to render
- `options.axeOptions`: Custom axe configuration
- `options.renderOptions`: React Testing Library render options

**Returns:**
- All React Testing Library render results
- `axe()`: Function to run axe-core analysis
- `expectAxeToHaveNoViolations()`: Jest assertion for no violations

### `testAccessibility(component, options)`

Convenience function for testing component accessibility.

### `axeConfig`

Pre-configured axe rules optimized for this healthcare application.

## Common Accessibility Issues to Test

1. **Semantic HTML**: Ensure proper use of semantic elements
2. **ARIA Labels**: Check aria-label, aria-labelledby, aria-describedby
3. **Keyboard Navigation**: Verify Tab order and keyboard interactions
4. **Focus Management**: Test focus trapping in modals
5. **Color Contrast**: Ensure sufficient contrast ratios
6. **Form Labels**: Verify all inputs have associated labels
7. **Heading Hierarchy**: Check proper heading structure
8. **Image Alt Text**: Ensure meaningful alt attributes
9. **Button Names**: Verify buttons have accessible names

## Example Test Cases

### Testing Form Accessibility
```javascript
it('should have accessible form elements', () => {
  const { getByLabelText } = renderWithAxe(<LoginForm />);

  const emailInput = getByLabelText('Email Address');
  const passwordInput = getByLabelText('Password');

  expect(emailInput).toBeInTheDocument();
  expect(passwordInput).toBeInTheDocument();
});
```

### Testing Modal Focus Trapping
```javascript
it('should trap focus in modal', async () => {
  const { getByRole } = renderWithAxe(<Modal />);

  const modal = getByRole('dialog');
  const closeButton = within(modal).getByLabelText('Close');

  // Focus should be trapped within modal
  userEvent.tab();
  expect(closeButton).toHaveFocus();
});
```

## Continuous Integration

Add to your CI pipeline:

```yaml
- name: Run Accessibility Tests
  run: npm run test:a11y
```

## Best Practices

1. **Test Early**: Include accessibility tests in development
2. **Test Realistically**: Use realistic data and user flows
3. **Test Across Browsers**: Run tests in multiple browsers
4. **Monitor Coverage**: Track accessibility test coverage
5. **Review Violations**: Address violations systematically
6. **User Testing**: Combine automated tests with manual testing

## Resources

- [axe-core Documentation](https://github.com/dequelabs/axe-core)
- [WCAG 2.1 Guidelines](https://www.w3.org/TR/WCAG21/)
- [React Accessibility](https://react.dev/learn/accessibility)
- [Testing Library Accessibility](https://testing-library.com/docs/dom-testing-library/api-accessibility/)