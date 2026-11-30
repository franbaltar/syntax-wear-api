import { FastifyInstance } from "fastify";
import {
  createNewCategory,
  deleteExistingCategory,
  getCategories,
  getCategoryById,
  updateExistingCategory,
} from "../controllers/categories.controller";
import { authenticate, authorizeAdmin } from "../middlewares/auth.middleware";
import { CreateCategory, UpdateCategory } from "../types";

export default async function categoriesRoutes(fastify: FastifyInstance) {
  fastify.get(
    "/",
    {
      schema: {
        tags: ["Categories"],
        description: "Lista categorias com busca e paginação opcionais",
        querystring: {
          type: "object",
          properties: {
            page: { type: "integer", minimum: 1 },
            limit: { type: "integer", minimum: 1, maximum: 100 },
            search: { type: "string" },
          },
        },
        response: {
          200: {
            type: "object",
            properties: {
              data: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    id: { type: "integer" },
                    name: { type: "string" },
                    slug: { type: "string" },
                    description: { type: "string", nullable: true },
                    active: { type: "boolean" },
                    createdAt: { type: "string", format: "date-time" },
                    updatedAt: { type: "string", format: "date-time" },
                  },
                  required: [
                    "id",
                    "name",
                    "slug",
                    "active",
                    "createdAt",
                    "updatedAt",
                  ],
                },
              },
              total: { type: "integer" },
              page: { type: "integer" },
              limit: { type: "integer" },
              totalPages: { type: "integer" },
            },
          },
        },
      },
    },
    getCategories,
  );

  fastify.get<{ Params: { id: string } }>(
    "/:id",
    {
      preHandler: authenticate,
      schema: {
        tags: ["Categories"],
        description: "Obtém uma categoria pelo ID",
        security: [{ bearerAuth: [] }],
        params: {
          type: "object",
          properties: {
            id: { type: "integer", minimum: 1 },
          },
          required: ["id"],
        },
        response: {
          200: {
            type: "object",
            properties: {
              id: { type: "integer" },
              name: { type: "string" },
              slug: { type: "string" },
              description: { type: "string", nullable: true },
              active: { type: "boolean" },
              createdAt: { type: "string", format: "date-time" },
              updatedAt: { type: "string", format: "date-time" },
            },
            required: [
              "id",
              "name",
              "slug",
              "active",
              "createdAt",
              "updatedAt",
            ],
          },
          401: {
            type: "object",
            properties: { message: { type: "string" } },
            required: ["message"],
          },
        },
      },
    },
    getCategoryById,
  );
}

export async function createCategoryRoutes(fastify: FastifyInstance) {
  fastify.post<{ Body: Omit<CreateCategory, "slug"> }>(
    "/",
    {
      preHandler: authorizeAdmin,
      schema: {
        tags: ["Categories"],
        description: "Cria uma categoria",
        security: [{ bearerAuth: [] }],
        body: {
          type: "object",
          properties: {
            name: { type: "string", minLength: 1 },
            description: { type: "string" },
          },
          required: ["name"],
        },
        response: {
          201: {
            type: "object",
            properties: {
              id: { type: "integer" },
              name: { type: "string" },
              slug: { type: "string" },
              description: { type: "string", nullable: true },
              active: { type: "boolean" },
              createdAt: { type: "string", format: "date-time" },
              updatedAt: { type: "string", format: "date-time" },
            },
            required: [
              "id",
              "name",
              "slug",
              "active",
              "createdAt",
              "updatedAt",
            ],
          },
          400: {
            type: "object",
            properties: {
              message: { type: "string" },
              errors: {},
            },
            required: ["message"],
          },
          401: {
            type: "object",
            properties: { message: { type: "string" } },
            required: ["message"],
          },
          403: {
            type: "object",
            properties: { message: { type: "string" } },
            required: ["message"],
          },
          409: {
            type: "object",
            properties: { message: { type: "string" } },
            required: ["message"],
          },
        },
      },
    },
    createNewCategory,
  );

  fastify.put<{ Params: { id: string }; Body: UpdateCategory }>(
    "/:id",
    {
      preHandler: authorizeAdmin,
      schema: {
        tags: ["Categories"],
        description: "Atualiza uma categoria",
        security: [{ bearerAuth: [] }],
        params: {
          type: "object",
          properties: {
            id: { type: "integer", minimum: 1 },
          },
          required: ["id"],
        },
        body: {
          type: "object",
          properties: {
            name: { type: "string", minLength: 1 },
            description: { type: "string", nullable: true },
            active: { type: "boolean" },
          },
        },
        response: {
          200: {
            type: "object",
            properties: {
              id: { type: "integer" },
              name: { type: "string" },
              slug: { type: "string" },
              description: { type: "string", nullable: true },
              active: { type: "boolean" },
              createdAt: { type: "string", format: "date-time" },
              updatedAt: { type: "string", format: "date-time" },
            },
            required: [
              "id",
              "name",
              "slug",
              "active",
              "createdAt",
              "updatedAt",
            ],
          },
          400: {
            type: "object",
            properties: {
              message: { type: "string" },
              errors: {},
            },
            required: ["message"],
          },
          401: {
            type: "object",
            properties: { message: { type: "string" } },
            required: ["message"],
          },
          403: {
            type: "object",
            properties: { message: { type: "string" } },
            required: ["message"],
          },
          404: {
            type: "object",
            properties: { message: { type: "string" } },
            required: ["message"],
          },
          409: {
            type: "object",
            properties: { message: { type: "string" } },
            required: ["message"],
          },
        },
      },
    },
    updateExistingCategory,
  );

  fastify.delete<{ Params: { id: string } }>(
    "/:id",
    {
      preHandler: authorizeAdmin,
      schema: {
        tags: ["Categories"],
        description: "Desativa uma categoria (soft delete)",
        security: [{ bearerAuth: [] }],
        params: {
          type: "object",
          properties: {
            id: { type: "integer", minimum: 1 },
          },
          required: ["id"],
        },
        response: {
          200: {
            type: "object",
            properties: { message: { type: "string" } },
            required: ["message"],
          },
          400: {
            type: "object",
            properties: {
              message: { type: "string" },
              errors: {},
            },
            required: ["message"],
          },
          401: {
            type: "object",
            properties: { message: { type: "string" } },
            required: ["message"],
          },
          403: {
            type: "object",
            properties: { message: { type: "string" } },
            required: ["message"],
          },
          404: {
            type: "object",
            properties: { message: { type: "string" } },
            required: ["message"],
          },
        },
      },
    },
    deleteExistingCategory,
  );
}
