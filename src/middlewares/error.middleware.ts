import { FastifyError, FastifyReply, FastifyRequest } from "fastify";
import z, { ZodError } from "zod";
import { ConflictError, NotFoundError } from "../utils/errors";

export const setErrorHandler = (
  error: FastifyError,
  request: FastifyRequest,
  reply: FastifyReply,
) => {
  if (error instanceof ConflictError) {
    return reply.status(error.statusCode).send({ message: error.message });
  }

  if (error instanceof NotFoundError) {
    return reply.status(error.statusCode).send({ message: error.message });
  }

  if (error instanceof ZodError) {
    return reply.status(400).send({
      message: "Erro de validação (zod)",
      errors: z.treeifyError(error),
    });
  }

  if (error.code === "FST_ERR_VALIDATION") {
    return reply.status(400).send({
      message: "Erro de validação (fastify)",
      errors: error.validation,
    });
  }

  return reply
    .status(500)
    .send({ message: "Erro interno do servidor", debug: error.message });
};
