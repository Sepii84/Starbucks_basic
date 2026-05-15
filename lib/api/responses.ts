import { ZodError } from "zod";

export function validationErrorResponse(error: ZodError) {
  return Response.json(
    {
      success: false,
      error: "Validation failed.",
      details: error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      })),
    },
    { status: 400 },
  );
}

export function errorResponse(message: string, status = 400) {
  return Response.json({ success: false, error: message }, { status });
}
