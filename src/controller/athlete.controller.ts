import { NextFunction, Request, Response } from "express";
import prisma from "../db/prisma";
import { successResponse } from "../utils/response";
import { NotFoundError } from "../utils/api-error";

export const getAthletes = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const athletes = await prisma.athleteProfile.findMany({
      include: {
        user: {
          select: {
            email: true,
            fullName: true,
            role: true,
            isActive: true,
          },
        },
      },
    });
    return successResponse(res, "Athletes fetched successfully.", { athletes });
  } catch (error) {
    next(error);
  }
};

export const deleteAthlete = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const athleteProfile = await prisma.athleteProfile.findUnique({
      where: { id: req.params.id },
    });

    if (!athleteProfile) {
      throw new NotFoundError("Athlete not found");
    }

    await prisma.athleteProfile.delete({
      where: { id: req.params.id },
    });

    await prisma.user.delete({
      where: { id: athleteProfile.userId },
    });

    return successResponse(res, "Athlete deleted successfully.");
  } catch (error) {
    next(error);
  }
};
