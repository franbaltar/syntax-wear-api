import { FastifyReply, FastifyRequest } from "fastify";
import {
  createCategory as saveCategory,
  deleteCategory as deactivateCategory,
  getCategories as listCategories,
  getCategoryById as findCategoryById,
  updateCategory as saveCategoryChanges,
} from "../services/categories.service";
import { CategoryFilters, CreateCategory, UpdateCategory } from "../types";
import {
  categoryIdSchema,
  categoryFiltersSchema,
  createCategorySchema,
  updateCategorySchema,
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

export const updateExistingCategory = async (
  request: FastifyRequest<{
    Params: { id: string };
    Body: UpdateCategory;
  }>,
  reply: FastifyReply,
) => {
  const { id } = categoryIdSchema.parse(request.params);
  const body = updateCategorySchema.parse(request.body);

  const category = await saveCategoryChanges(id, {
    ...body,
    ...(body.name !== undefined && {
      slug: slugify(body.name, {
        lower: true,
        strict: true,
        locale: "pt",
      }),
    }),
  });

  reply.status(200).send(category);
};

export const deleteExistingCategory = async (
  request: FastifyRequest<{ Params: { id: string } }>,
  reply: FastifyReply,
) => {
  const { id } = categoryIdSchema.parse(request.params);
  await deactivateCategory(id);

  reply.status(200).send({ message: "Categoria desativada com sucesso." });
};
