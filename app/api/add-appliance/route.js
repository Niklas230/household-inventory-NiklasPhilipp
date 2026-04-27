import pool from "../../../lib/db";
import { cleanData } from "../../../lib/clean";
import { validateAppliance } from "../../../lib/validation";

export async function POST(req) {
  try {
    const body = await req.json();

    // Clean and validate data on the server before using it.
    const cleaned = cleanData(body);
    const check = validateAppliance(cleaned);

    if (!check.ok) {
      return Response.json(
        { message: "Validation failed", errors: check.errors },
        { status: 400 }
      );
    }

    const data = check.data;

    // Check if the serial number already exists.
    const [existingAppliance] = await pool.query(
      "SELECT appliance_id FROM appliances WHERE serial_number = ?",
      [data.serial_number]
    );

    if (existingAppliance.length > 0) {
      return Response.json(
        { message: "Appliance already exists" },
        { status: 409 }
      );
    }

    // Check if the user already exists by email.
    const [existingUser] = await pool.query(
      "SELECT user_id FROM users WHERE email = ?",
      [data.email]
    );

    let userId;

    if (existingUser.length > 0) {
      userId = existingUser[0].user_id;
    } else {
      const [userResult] = await pool.query(
        `INSERT INTO users (first_name, last_name, address, mobile, email, eircode)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
          data.first_name,
          data.last_name,
          data.address,
          data.mobile,
          data.email,
          data.eircode,
        ]
      );

      userId = userResult.insertId;
    }

    // Add appliance and link it to the user with the foreign key.
    const [applianceResult] = await pool.query(
      `INSERT INTO appliances
       (user_id, appliance_type, brand, model_number, serial_number, purchase_date, warranty_expiration_date, cost)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        data.appliance_type,
        data.brand,
        data.model_number,
        data.serial_number,
        data.purchase_date,
        data.warranty_expiration_date,
        data.cost,
      ]
    );

    return Response.json(
      {
        message: "New appliance added successfully.",
        appliance_id: applianceResult.insertId,
      },
      { status: 201 }
    ); 
    //logs error but sends simpler message to browse
  } catch (error) {
    console.error("Add appliance error:", error);

    return Response.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}