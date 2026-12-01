import type { MemberRole, Role } from "../constants";

declare global {
  namespace Express {
    interface Request {
      user?: any;
      agency?: { id: string; memberRole: MemberRole; ownerId: string };
      files?: {
        [fieldname: string]: Express.Multer.File[];
      };
      file?: Express.Multer.File;
    }
  }
}

export { };
