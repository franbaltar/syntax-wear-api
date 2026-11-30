import { FastifyReply, FastifyRequest } from "fastify";
import {
  createCategory as saveCategory,
  getCategories as listCategories,
  getCategoryById as findCategoryById,
} from "../services/categories.service";
import { CategoryFilters, CreateCategory } from "../types";
import {
  categoryFiltersSchema,
  createCategorySchema,
} from "../utils/validators";
import slugify from "slugify";

export const getCategories = async (
  request: FastifyRequest<{ Querystring: CategoryFilters }>,
  reply: FastifyReply,
) => {
  const filters = categoryFiltersSchema.parse(request.query);
  const categories = await listCategories(filters);
  reply.status(200).send(categories);
};

export const getCategoryById = async (
  request: FastifyRequest<{ Params: { id: string } }>,
  reply: FastifyReply,
) => {
  const category = await findCategoryById(Number(request.params.id));
  reply.status(200).send(category);
};

export const createNewCategory = async (
  request: FastifyRequest<{ Body: Omit<CreateCategory, "slug"> }>,
  reply: FastifyReply,
) => {
  const body = createCategorySchema.parse(request.body);
  const category = await saveCategory({
    ...body,
    slug: slugify(body.name, { lower: true, strict: true, locale: "pt" }),
  });

  reply.status(201).send(category);
};
