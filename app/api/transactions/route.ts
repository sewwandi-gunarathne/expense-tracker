import { NextResponse } from "next/server";
import { ensureDatabaseReady, prisma, resolvedDatabaseUrl } from "@/lib/prisma";
import { validateTransactionPayload } from "./validation";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await ensureDatabaseReady();
    const transactions = await prisma.transaction.findMany({
      orderBy: [{ date: "desc" }, { createdAt: "desc" }],
    });
    return NextResponse.json(transactions);
  } catch (error) {
    console.error("GET /api/transactions failed:", error);
    const detail =
      error instanceof Error ? error.message : "Unknown server error.";
    return NextResponse.json(
      {
        error: "Failed to load transactions.",
        ...(process.env.NODE_ENV !== "production"
          ? { detail, databaseUrl: resolvedDatabaseUrl }
          : {}),
      },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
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

    const created = await prisma.transaction.create({
      data: payload,
    });

    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error("POST /api/transactions failed:", error);
    const detail =
      error instanceof Error ? error.message : "Unknown server error.";
    return NextResponse.json(
      {
        error: "Failed to create transaction.",
        ...(process.env.NODE_ENV !== "production"
          ? { detail, databaseUrl: resolvedDatabaseUrl }
          : {}),
      },
      { status: 500 },
    );
  }
}
