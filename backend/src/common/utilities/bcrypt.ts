import { hashSync, compareSync } from 'bcrypt';

export const generatePasswordHash = (password: string): string => hashSync(password, Number(process.env.PASSWORD_SALT));
export const compareHashPassword = (password: string, hashPassword: string): boolean => compareSync(password, hashPassword);
