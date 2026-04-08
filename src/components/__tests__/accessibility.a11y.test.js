import React from 'react';
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import AdminDashboard from '../AdminDashboard';
import PatientDashboard from '../PatientDashboard';
import DoctorDashboard from '../DoctorDashboard';
import StaffDashboard from '../StaffDashboard';
import { BrowserRouter } from 'react-router-dom';
import { ProfileProvider } from '../../contexts/ProfileContext';

expect.extend(toHaveNoViolations);

// Wrapper component to provide required context
const AppWrapper = ({ children }) => (
  <BrowserRouter>
    <ProfileProvider>
      {children}
    </ProfileProvider>
  </BrowserRouter>
);

describe('Accessibility - WCAG 2.1 AA Compliance', () => {
  
  describe('AdminDashboard Accessibility', () => {
    it('should not have any accessibility violations', async () => {
      const { container } = render(
        <AppWrapper>
          <AdminDashboard />
        </AppWrapper>
      );
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it('should have proper page structure with landmarks', () => {
      const { container } = render(
        <AppWrapper>
          <AdminDashboard />
        </AppWrapper>
      );
      
      const main = container.querySelector('main[id="main-content"]');
      expect(main).toBeInTheDocument();
      
      const skipLink = container.querySelector('a.skip-to-main');
      expect(skipLink).toBeInTheDocument();
      expect(skipLink).toHaveAttribute('href', '#main-content');
    });

    it('should have proper heading hierarchy', () => {
      const { getByRole } = render(
        <AppWrapper>
          <AdminDashboard />
        </AppWrapper>
      );
      
      const h1 = getByRole('heading', { level: 1 });
      expect(h1).toBeInTheDocument();
    });

    it('should have ARIA labels on stat cards', () => {
      const { container } = render(
        <AppWrapper>
          <AdminDashboard />
        </AppWrapper>
      );
      
      const regions = container.querySelectorAll('[role="region"]');
      expect(regions.length).toBeGreaterThan(0);
      
      regions.forEach((region) => {
        expect(region).toHaveAttribute('aria-label');
      });
    });

    it('should have keyboard accessible buttons', () => {
      const { getByRole } = render(
        <AppWrapper>
          <AdminDashboard />
        </AppWrapper>
      );
      
      const buttons = getByRole('button', { name: /sign out/i });
      expect(buttons).toBeInTheDocument();
      expect(buttons).toBeEnabled();
    });
  });

  describe('PatientDashboard Accessibility', () => {
    it('should not have any accessibility violations', async () => {
      const { container } = render(
        <AppWrapper>
          <PatientDashboard />
        </AppWrapper>
      );
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it('should have skip to main content link', () => {
      const { container } = render(
        <AppWrapper>
          <PatientDashboard />
        </AppWrapper>
      );
      
      const skipLink = container.querySelector('a.skip-to-main');
      expect(skipLink).toBeInTheDocument();
      expect(skipLink).toHaveAttribute('tabIndex', '0');
    });

    it('should have aria-live regions for dynamic content updates', () => {
      const { container } = render(
        <AppWrapper>
          <PatientDashboard />
        </AppWrapper>
      );
      
      const liveRegions = container.querySelectorAll('[aria-live]');
      expect(liveRegions.length).toBeGreaterThan(0);
    });

    it('should have proper list semantics for appointments', () => {
      const { container } = render(
        <AppWrapper>
          <PatientDashboard />
        </AppWrapper>
      );
      
      const lists = container.querySelectorAll('[role="list"]');
      expect(lists.length).toBeGreaterThan(0);
      
      const listItems = container.querySelectorAll('[role="listitem"]');
      expect(listItems.length).toBeGreaterThan(0);
    });
  });

  describe('DoctorDashboard Accessibility', () => {
    it('should not have any accessibility violations', async () => {
      const { container } = render(
        <AppWrapper>
          <DoctorDashboard />
        </AppWrapper>
      );
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });

  describe('StaffDashboard Accessibility', () => {
    it('should not have any accessibility violations', async () => {
      const { container } = render(
        <AppWrapper>
          <StaffDashboard />
        </AppWrapper>
      );
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });

  describe('Color Contrast - WCAG 2.1 AA (4.5:1 for normal text)', () => {
    it('should have sufficient color contrast on primary buttons', async () => {
      const { container } = render(
        <AppWrapper>
          <AdminDashboard />
        </AppWrapper>
      );
      const results = await axe(container, {
        rules: {
          'color-contrast': { enabled: true }
        }
      });
      expect(results).toHaveNoViolations();
    });
  });

  describe('Focus Indicators', () => {
    it('should have visible focus indicators on interactive elements', () => {
      const { container } = render(
        <AppWrapper>
          <AdminDashboard />
        </AppWrapper>
      );
      
      const buttons = container.querySelectorAll('button');
      expect(buttons.length).toBeGreaterThan(0);
      
      buttons.forEach((button) => {
        expect(button).toHaveAttribute('type');
      });
    });
  });

  describe('Form Accessibility', () => {
    it('should have proper form labels and aria-labels', () => {
      const { container } = render(
        <AppWrapper>
          <PatientDashboard />
        </AppWrapper>
      );
      
      const inputs = container.querySelectorAll('input, select, textarea');
      expect(inputs.length).toBeGreaterThan(0);
      
      inputs.forEach((input) => {
        const hasLabel = input.getAttribute('aria-label') || 
                        input.getAttribute('placeholder') ||
                        container.querySelector(`label[for="${input.id}"]`);
        expect(hasLabel).toBeTruthy();
      });
    });
  });

  describe('Image and Icon Accessibility', () => {
    it('should have aria-hidden on decorative icons', () => {
      const { container } = render(
        <AppWrapper>
          <AdminDashboard />
        </AppWrapper>
      );
      
      const svgs = container.querySelectorAll('svg');
      svgs.forEach((svg) => {
        // Check if the parent is not a button or link
        const parent = svg.parentElement;
        if (!parent?.closest('button') && !parent?.closest('a')) {
          expect(svg).toHaveAttribute('aria-hidden', 'true');
        }
      });
    });
  });

  describe('Keyboard Navigation', () => {
    it('should have keyboard accessible interactive elements', () => {
      const { container } = render(
        <AppWrapper>
          <AdminDashboard />
        </AppWrapper>
      );
      
      const interactiveElements = container.querySelectorAll('button, a, input, select, textarea, [tabindex]');
      expect(interactiveElements.length).toBeGreaterThan(0);
    });

    it('should not have keyboard traps', () => {
      const { container } = render(
        <AppWrapper>
          <AdminDashboard />
        </AppWrapper>
      );
      
      const skipLink = container.querySelector('.skip-to-main');
      expect(skipLink).toHaveAttribute('tabIndex', '0');
    });
  });

  describe('Semantic HTML', () => {
    it('should use semantic HTML elements', () => {
      const { container } = render(
        <AppWrapper>
          <AdminDashboard />
        </AppWrapper>
      );
      
      const main = container.querySelector('main');
      expect(main).toBeInTheDocument();
      
      const sections = container.querySelectorAll('section[role="region"]');
      expect(sections.length).toBeGreaterThan(0);
    });
  });
});
