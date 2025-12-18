import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { Portfolio } from '../models';

export const getPortfolioItems = async (req: Request, res: Response) => {
  try {
    const portfolioItems = await Portfolio.findAll({
      order: [['completedAt', 'DESC']],
    });
    res.json(portfolioItems);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const createPortfolioItem = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const portfolioItem = await Portfolio.create(req.body);
    res.status(201).json(portfolioItem);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const updatePortfolioItem = async (req: Request, res: Response) => {
  try {
    const portfolioItem = await Portfolio.findByPk(req.params.id);
    if (!portfolioItem) {
      return res.status(404).json({ message: 'Portfolio item not found' });
    }

    await portfolioItem.update(req.body);
    res.json(portfolioItem);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const deletePortfolioItem = async (req: Request, res: Response) => {
  try {
    const portfolioItem = await Portfolio.findByPk(req.params.id);
    if (!portfolioItem) {
      return res.status(404).json({ message: 'Portfolio item not found' });
    }

    await portfolioItem.destroy();
    res.json({ message: 'Portfolio item deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};