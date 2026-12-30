import { User } from '../models/user.models.js';
import { ProjectMember } from '../models/project-member.models.js';
import { ApiError } from '../utils/api-error.js';
import { asyncHandler } from '../utils/async-handler.js';
import jwt from 'jsonwebtoken';


export const verifyJWT = asyncHandler(async (req, res, next) => {
    const token = req.cookie?.accessToken || req.header("Authorization")?.replace("Bearer ", "");
    

    if(!token) {
        throw new ApiError("unauthorized request", 401);
    }

    try {
       const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
       const user = await User.findById(decodedToken?._id).select("-password -refreshToken -emailVerificationToken -emailVerificationExpiry");
       if(!user) {
        throw new ApiError("Invalid access token", 401);
    }
    req.user = user;
    next();
    }catch(error) {
        throw new ApiError("Invalid access token", 401);
    }
});

export const validateProjectPermission = (roles = []) => {
    asyncHandler(async (req, res, next) => {
        const { projectId} = req.params;

        if(!projectId) {
            throw new ApiError(400, "project id is missing")
        }

        const project = await ProjectMember.findOne({
            project: new mongoose.Types.ObjectId(projectId),
            user: new mongoose.Types.ObjectId(req.user._id),
            
        })

        if(!project) {
            throw new ApiError(400, "project not found or you don't have permission to access this project")
        }

        const givenRole = project?.roles

        req.user.role = givenRole;

        if(!roles.includes(givenRole)) {
            throw new ApiError(403, "You don't have permission to perform this action")
        }
    });
}