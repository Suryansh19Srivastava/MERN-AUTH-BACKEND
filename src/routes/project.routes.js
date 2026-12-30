import { Router } from "express";

import {
    addMembersToProject,
    createProject,
    deleteMember,
    getProjectById,
    getProjectMembers,
    getProjects,
    updateMemberRole,
    deleteProject, 
    updateProject
} from "../controllers/project.controller.js";

import { validate } from "../middlewares/validator.middleware.js";
import {
    createProjectValidator, addMembersToProjectValidator
} from "../validators/index.js";

import { verifyJWT,
        validateProjectPermission
 } from "../middlewares/auth.middleware.js";

const router = Router();
router.use(verifyJWT);

router
 .route('/:projectId')
 .get(validateProjectPermission(AvailableUserRole),getProjectById)
 .put(
    validateProjectPermission([UserRolesEnum.ADMIN]),
    validate,
    updateProject
 )

 .delete(
    validateProjectPermission([UserRolesEnum.ADMIN]),
    deleteProject
 );

 router
    .route('/:projectId/members')
    .get(getProjectMembers)
    .post(
        validateProjectPermission([UserRolesEnum.ADMIN]),
        addMembersToProjectValidator(),
        validate,
        addMembersToProject
    )

    router
    .route('/:projectId/members/:userId')
    .put(validateProjectPermission([UserRolesEnum.ADMIN]),
      updateMemberRole)
    .delete(validateProjectPermission([UserRolesEnum.ADMIN]),
    deleteMember);
 

export default router;