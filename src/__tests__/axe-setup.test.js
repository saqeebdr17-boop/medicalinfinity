import React from 'react';
import { axe } from '../testUtils';

describe('axe-core setup test', () => {
    it('should load axe-core correctly', () => {
        expect(axe).toBeDefined();
        expect(typeof axe).toBe('function');
    });
});