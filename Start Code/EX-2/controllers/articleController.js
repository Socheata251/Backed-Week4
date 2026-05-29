import articleModel from '../models/articleModel.js';

const getArticles = async (req, res, next) => {
  try {
    const articles = articleModel.getAllArticles();
    res.json({ message: 'Get all articles successfully', data: articles });
  } catch (error) {
    next(error);
  }
};

const getArticle = async (req, res, next) => {
  try {
    const article = articleModel.getArticleById(parseInt(req.params.id));
    if (!article) return res.status(404).json({ message: 'Article not found' });
    res.json({ message: 'Get article successfully', data: article });
  } catch (error) {
    next(error);
  }
};

const getArticlesByCategory = async (req, res, next) => {
  try {
    const articles = articleModel.getArticlesByCategory(parseInt(req.params.categoryId));
    res.json({ message: 'Get articles by category successfully', data: articles });
  } catch (error) {
    next(error);
  }
};

const getArticlesByJournalist = async (req, res, next) => {
  try {
    const articles = articleModel.getArticlesByJournalist(parseInt(req.params.journalistId));
    res.json({ message: 'Get articles by journalist successfully', data: articles });
  } catch (error) {
    next(error);
  }
};

const createArticle = async (req, res, next) => {
  try {
    const { title, content, journalistId, categoryId } = req.body;
    if (!title || !content || !journalistId || !categoryId) {
      return res.status(400).json({ message: 'title, content, journalistId, categoryId are required' });
    }
    const newArticle = articleModel.createArticle({ title, content, journalistId, categoryId });
    res.status(201).json({ message: 'Article created successfully', data: newArticle });
  } catch (error) {
    next(error);
  }
};

const updateArticle = async (req, res, next) => {
  try {
    const updated = articleModel.updateArticle(parseInt(req.params.id), req.body);
    if (!updated) return res.status(404).json({ message: 'Article not found' });
    res.json({ message: 'Article updated successfully', data: updated });
  } catch (error) {
    next(error);
  }
};

const deleteArticle = async (req, res, next) => {
  try {
    const deleted = articleModel.deleteArticle(parseInt(req.params.id));
    if (!deleted) return res.status(404).json({ message: 'Article not found' });
    res.json({ message: 'Article deleted successfully', data: deleted });
  } catch (error) {
    next(error);
  }
};

export { getArticles, getArticle, getArticlesByCategory, getArticlesByJournalist, createArticle, updateArticle, deleteArticle };