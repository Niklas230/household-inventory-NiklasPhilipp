import pool from "../../../lib/db";
import { cleanData } from "../../../lib/clean";
import { validateSearch } from "../../../lib/validation";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);

    const cleaned = cleanData({
      serial_number: searchParams.get("serial_number") || "",
      appliance_type: searchParams.get("appliance_type") || "",
      brand: searchParams.get("brand") || "",
      model_number: searchParams.get("model_number") || "",
    });

    const check = validateSearch(cleaned);

    if (!check.ok) {
      return Response.json(
        { message: "Validation failed", errors: check.errors },
        { status: 400 }
      );
    }

    let sql = `
      SELECT
        u.user_id,
        u.first_name,
        u.last_name,
        u.address,
        u.mobile,
        u.email,
        u.eircode,
        a.appliance_id,
        a.appliance_type,
        a.brand,
        a.model_number,
        a.serial_number,
        DATE_FORMAT(a.purchase_date, '%Y-%m-%d') AS purchase_date,
        DATE_FORMAT(a.warranty_expiration_date, '%Y-%m-%d') AS warranty_expiration_date,
        CAST(a.cost AS CHAR) AS cost
      FROM appliances a
      JOIN users u ON a.user_id = u.user_id
    `;

    const conditions = [];
    const values = [];

    if (cleaned.serial_number) {
      conditions.push("a.serial_number = ?");
      values.push(cleaned.serial_number);
    }

    if (cleaned.appliance_type) {
      conditions.push("a.appliance_type = ?");
      values.push(cleaned.appliance_type);
    }

    if (cleaned.brand) {
      conditions.push("a.brand LIKE ?");
      values.push("%" + cleaned.brand + "%");
    }

    if (cleaned.model_number) {
      conditions.push("a.model_number LIKE ?");
      values.push("%" + cleaned.model_number + "%");
    }

    sql += " WHERE " + conditions.join(" AND ");
    sql += " ORDER BY a.appliance_id DESC";

    const [rows] = await pool.query(sql, values);

    if (rows.length === 0) {
      return Response.json(
        { message: "No matching appliance found!", results: [] },
        { status: 404 }
      );
    }

    return Response.json(
      { results: rows },
      { status: 200 }
    );
  } catch (error) {
    console.error("Search appliance error:", error);

    return Response.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}