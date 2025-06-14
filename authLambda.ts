import { AuthInput, AuthResponse } from "./interfaces";
import jwt from 'jsonwebtoken';
export const SECRET_KEY = 'default_secret';


export const handler = async (event: AuthInput): Promise<AuthResponse> => {
  const { email, password } = event;

  const isEmailValid = email.includes('@');
  const isPasswordValid = password.length >= 8;

  if (isEmailValid && isPasswordValid) {
    const token = jwt.sign({ email }, SECRET_KEY, { expiresIn: '1h' });
    return {
      success: true,
      token: token,
    };
  } else {
    return {
      success: false,
      error: 'Invalid email or password',
    };
  }
};
export { AuthInput };

