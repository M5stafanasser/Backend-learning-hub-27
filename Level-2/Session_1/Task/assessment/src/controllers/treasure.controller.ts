import { Request, Response } from "express";
import { Treasure } from "../models/treasure.model";

export const getAllTreasures = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read optional req.query.category
  // TODO: build filter; Treasure.find(filter)
  // TODO: 200 { message, treasures }

  const category = req.query.category;
  const treasures = await Treasure.find();
  if (category) {
     const filteredTreasures = treasures.filter(treasure => treasure.category === category);
  }
  if (!treasures) {
    return res.status(404).json({ message: "No treasures found" });
  }
  return res.status(200).json({ message: "Treasures retrieved successfully", treasures });

};

export const createTreasure = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read name, category, value, description from req.body
  // TODO: Treasure.create(...)
  // TODO: 201 { message, treasure }
  // TODO: wrap in try/catch -> 500
  const { name, category, value, description } = req.body;
  try {
    const treasure = await Treasure.create({ name, category, value, description });
    return res.status(201).json({ message: "Treasure created successfully", treasure });
  }
  catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// BONUS
export const getTreasureById = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read req.params.id, Treasure.findById
  // TODO: not found -> 404
  // TODO: 200 { treasure }
  const  id = req.params;
  try {
    const treasure = await Treasure.findById(id);
    if (!treasure) {
      return res.status(404).json({ message: "Treasure not found" });
    }
    return res.status(200).json({ treasure });
  }
  catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
