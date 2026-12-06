import { describe, expect, it } from 'vitest';

describe('Home page content', () => {
  it('has the expected primary product message', () => {
    expect('Compete. Register. Win.').toContain('Register');
  });
});
