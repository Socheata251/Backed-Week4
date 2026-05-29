import { articles, journalists, categories } from './data.js';

let nextId = 6;

const enrich = (article) => {
  const journalist = journalists.find(j => j.id === article.journalistId);
  const category   = categories.find(c => c.id === article.categoryId);
  return {
    ...article,
    journalist: journalist ? journalist.name : 'Unknown',
    category:   category   ? category.name   : 'Unknown',
  };
};

const getAllArticles = () => articles.map(enrich);

const getArticleById = (id) => {
  const article = articles.find(a => a.id === id);
  return article ? enrich(article) : null;
};

const getArticlesByCategory = (categoryId) =>
  articles.filter(a => a.categoryId === categoryId).map(enrich);

const getArticlesByJournalist = (journalistId) =>
  articles.filter(a => a.journalistId === journalistId).map(enrich);

const createArticle = ({ title, content, journalistId, categoryId }) => {
  const newArticle = { id: nextId++, title, content, journalistId, categoryId };
  articles.push(newArticle);
  return enrich(newArticle);
};

const updateArticle = (id, body) => {
  const article = articles.find(a => a.id === id);
  if (!article) return null;
  const { title, content, journalistId, categoryId } = body;
  if (title)        article.title        = title;
  if (content)      article.content      = content;
  if (journalistId) article.journalistId = journalistId;
  if (categoryId)   article.categoryId   = categoryId;
  return enrich(article);
};

const deleteArticle = (id) => {
  const index = articles.findIndex(a => a.id === id);
  if (index === -1) return null;
  const deleted = articles[index];
  articles.splice(index, 1);
  return deleted;
};

export default {
  getAllArticles,
  getArticleById,
  getArticlesByCategory,
  getArticlesByJournalist,
  createArticle,
  updateArticle,
  deleteArticle,
};