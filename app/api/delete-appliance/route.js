import pool from "../../../lib/db";
import { cleanData } from "../../../lib/clean";
import { validateSerialNumber } from "../../../lib/validation";

export async function DELETE(req) {
  try {
    const body = await req.json();
    const cleaned = cleanData(body);

    const serialError = validateSerialNumber(cleaned.serial_number);

    if (serialError) {
      return Response.json(
        { message: "Validation failed", errors: [serialError] },
        { status: 400 }
      );
    }

    // Check the record exists before deleting.
    const [rows] = await pool.query(
      "SELECT appliance_id FROM appliances WHERE serial_number = ?",
      [cleaned.serial_number]
    );

    if (rows.length === 0) {
      return Response.json(
        { message: "No matching appliance found!" },
        { status: 404 }
      );
    }

    await pool.query(
      "DELETE FROM appliances WHERE serial_number = ?",
      [cleaned.serial_number]
    );

    return Response.json(
      { message: "Appliance Deleted." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete appliance error:", error);

    return Response.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}