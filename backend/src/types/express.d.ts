import type { Role, MemberRole } from '../constants';

declare global {
  namespace Express {
    interface User {
      id: string;
      _id: any;
      role: Role;
      email: string;
      status?: string;
    }

    interface AgencyContext {
      id: string;
      memberRole: MemberRole;
      ownerId: string;
    }

    interface Request {
      user?: User;
      agency?: AgencyContext;
    }
  }
}

export {};
