import jwt from 'jsonwebtoken';
import { handler, AuthInput, SECRET_KEY } from './authLambda'; 

describe('authLambda', () => {
  it('returns success for valid credentials and a valid JWT token', async () => {
    const input: AuthInput = {
      email: 'user@example.com',
      password: 'securePass123',
    };

    const result = await handler(input);

    expect(result.success).toBe(true);
    expect(result.token).toBeDefined();

    const decoded = jwt.verify(result.token!, SECRET_KEY) as any;
    expect(decoded.email).toBe(input.email);
  });

  it('returns error for invalid email', async () => {
    const input: AuthInput = {
      email: 'userexample.com',
      password: 'securePass123',
    };

    const result = await handler(input);
    expect(result).toEqual({
      success: false,
      error: 'Invalid email or password',
    });
  });

  it('returns error for short password', async () => {
    const input: AuthInput = {
      email: 'user@example.com',
      password: '123',
    };

    const result = await handler(input);
    expect(result).toEqual({
      success: false,
      error: 'Invalid email or password',
    });
  });

  it('returns error for both invalid email and short password', async () => {
    const input: AuthInput = {
      email: 'invalidemail',
      password: '123',
    };

    const result = await handler(input);
    expect(result).toEqual({
      success: false,
      error: 'Invalid email or password',
    });
  });
});
