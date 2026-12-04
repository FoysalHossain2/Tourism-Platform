import 'express';
import type { Role, MemberRole } from '../constants';

declare module 'express' {
  interface Request {
    user?: {
      id: string;
      _id: any;
      role: Role;
      email: string;
      status?: string;
    };
    agency?: {
      id: string;
      memberRole: MemberRole;
      ownerId: string;
    };
  }
}
