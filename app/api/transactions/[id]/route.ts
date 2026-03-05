import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { ensureDatabaseReady, prisma } from "@/lib/prisma";
import { validateTransactionPayload } from "../validation";

interface RouteContext {
  params: Promise<{ id: string }>;
}

const normalizeId = (id: string) => id.trim();

export async function PUT(request: Request, context: RouteContext) {
  const { id: rawId } = await context.params;
  const id = normalizeId(rawId);

  if (!id) {
    return NextResponse.json({ error: "Transaction id is required." }, { status: 400 });
  }

  try {
    await ensureDatabaseReady();
    const body = await request.json();
    const { payload, error } = validateTransactionPayload(body);

    if (error || !payload) {
      return NextResponse.json(
        { error: error || "Invalid transaction payload." },
        { status: 400 },
      );
    }

    const updated = await prisma.transaction.update({
      where: { id },
      data: payload,
    });

    return NextResponse.json(updated);
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      return NextResponse.json(
        { error: "Transaction not found." },
        { status: 404 },
      );
    }

    console.error(`PUT /api/transactions/${id} failed:`, error);
    return NextResponse.json(
      { error: "Failed to update transaction." },
      { status: 500 },
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { id: rawId } = await context.params;
  const id = normalizeId(rawId);

  if (!id) {
    return NextResponse.json({ error: "Transaction id is required." }, { status: 400 });
  }

  try {
    await ensureDatabaseReady();
    await prisma.transaction.delete({
      where: { id },
    });
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      return NextResponse.json(
        { error: "Transaction not found." },
        { status: 404 },
      );
    }

    console.error(`DELETE /api/transactions/${id} failed:`, error);
    return NextResponse.json(
      { error: "Failed to delete transaction." },
      { status: 500 },
    );
  }
}
