import type { Role, MemberRole } from '../constants';

declare module 'express-serve-static-core' {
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
