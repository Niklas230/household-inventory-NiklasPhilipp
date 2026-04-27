import pool from "../../../lib/db";
import { cleanData } from "../../../lib/clean";
import { validateAppliance } from "../../../lib/validation";

export async function PUT(req) {
  try {
    const body = await req.json();

    // Clean and validate all fields again on the server.
    const cleaned = cleanData(body);
    const check = validateAppliance(cleaned);

    if (!check.ok) {
      return Response.json(
        { message: "Validation failed", errors: check.errors },
        { status: 400 }
      );
    }

    const data = check.data;

    // Find the appliance by serial number.
    const [applianceRows] = await pool.query(
      "SELECT appliance_id, user_id FROM appliances WHERE serial_number = ?",
      [data.serial_number]
    );

    if (applianceRows.length === 0) {
      return Response.json(
        { message: "No matching appliance found!" },
        { status: 404 }
      );
    }

    const appliance = applianceRows[0];

    // Prevent changing email to one used by another user.
    const [emailRows] = await pool.query(
      "SELECT user_id FROM users WHERE email = ? AND user_id <> ?",
      [data.email, appliance.user_id]
    );

    if (emailRows.length > 0) {
      return Response.json(
        { message: "Email already belongs to another user." },
        { status: 409 }
      );
    }

    await pool.query(
      `UPDATE users
       SET first_name = ?, last_name = ?, address = ?, mobile = ?, email = ?, eircode = ?
       WHERE user_id = ?`,
      [
        data.first_name,
        data.last_name,
        data.address,
        data.mobile,
        data.email,
        data.eircode,
        appliance.user_id,
      ]
    );

    await pool.query(
      `UPDATE appliances
       SET appliance_type = ?, brand = ?, model_number = ?, purchase_date = ?, warranty_expiration_date = ?, cost = ?
       WHERE appliance_id = ?`,
      [
        data.appliance_type,
        data.brand,
        data.model_number,
        data.purchase_date,
        data.warranty_expiration_date,
        data.cost,
        appliance.appliance_id,
      ]
    );

    return Response.json(
      { message: "Appliance has been updated." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Update appliance error:", error);

    return Response.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}