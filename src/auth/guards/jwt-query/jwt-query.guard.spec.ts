import { JwtQueryGuard } from './jwt-query.guard';

describe('JwtQueryGuard', () => {
  it('should be defined', () => {
    expect(new JwtQueryGuard()).toBeDefined();
  });
});
