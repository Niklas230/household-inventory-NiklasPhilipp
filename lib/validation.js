
//allowed items -> dropdown
export const applianceTypes = [
  "Fridge",
  "Washing machine",
  "Dishwasher",
  "Dryer",
  "Oven",
  "Microwave",
  "Coffe M.",
  "Toaster",
  "Other",
];
//user validation
export const inputPatterns = {
  name: "[A-Za-z' -]{2,50}",
  address: "[A-Za-z0-9 ,.'\\-/]{5,120}",
  mobile: "(\\+353|0)[0-9\\s-]{7,15}",
  eircode: "[A-Za-z][0-9]{2}\\s?[A-Za-z0-9]{4}",
  brand: "[A-Za-z0-9 .'-]{2,50}",
  model: "[A-Za-z0-9-]{2,30}",
  serial: "[A-Za-z0-9-]{4,40}",
};

// Allows 2-50 letters, spaces, apostrophes and hyphens for names.
const nameRegex = /^[A-Za-z' -]{2,50}$/;

// Allows a normal address with letters, numbers, spaces and common punctuation.
const addressRegex = /^[A-Za-z0-9 ,.'\-/]{5,120}$/;

// Allows Irish-style mobile numbers beginning with 0 or +353, with spaces or hyphens.
const mobileRegex = /^(\+353|0)[0-9\s-]{7,15}$/;

// Checks for a basic email format with text, @ symbol, domain and extension.
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Checks for an Eircode-style format, for example D02 AB12 or D02AB12.
const eircodeRegex = /^[A-Za-z][0-9]{2}\s?[A-Za-z0-9]{4}$/;

// Allows letters and spaces for the appliance type chosen from the dropdown.
const applianceTypeRegex = /^[A-Za-z ]{3,40}$/;

// Allows appliance brand text with letters, numbers, spaces and small punctuation.
const brandRegex = /^[A-Za-z0-9 .'-]{2,50}$/;

// Allows model numbers made from letters, numbers and hyphens.
const modelRegex = /^[A-Za-z0-9-]{2,30}$/;

// Allows serial numbers made from letters, numbers and hyphens.
const serialRegex = /^[A-Za-z0-9-]{4,40}$/;

// Checks that dates arrive from the date picker as YYYY-MM-DD.
const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

// Allows a positive price with up to 6 digits before the decimal and 2 after it.
const costRegex = /^\d{1,6}(\.\d{1,2})?$/;

function realDate(value) {
  if (!dateRegex.test(value)) return false;

  const date = new Date(value + "T00:00:00Z");

  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function validateSerialNumber(serialNumber) {
  if (!serialRegex.test(serialNumber)) {
    return "Serial number must be 4-40 characters, using letters, numbers or hyphens.";
  }

  return "";
}
// v. optional search fields before query runs

export function validateSearch(data) {
  const errors = [];

  if (!data.serial_number && !data.appliance_type && !data.brand && !data.model_number) {
    errors.push("Enter at least one search value.");
  }

  if (data.serial_number && !serialRegex.test(data.serial_number)) {
    errors.push("Serial number format is not valid.");
  }

  if (data.appliance_type && (!applianceTypeRegex.test(data.appliance_type) || !applianceTypes.includes(data.appliance_type))) {
    errors.push("Appliance type is not valid.");
  }

  if (data.brand && !/^[A-Za-z0-9 .'-]{1,50}$/.test(data.brand)) {
    errors.push("Brand search value is not valid.");
  }

  if (data.model_number && !/^[A-Za-z0-9-]{1,30}$/.test(data.model_number)) {
    errors.push("Model number search value is not valid.");
  }

  return { ok: errors.length === 0, errors };
}

export function validateAppliance(data) {
  const errors = [];

  if (!nameRegex.test(data.first_name)) errors.push("First name is not valid.");
  if (!nameRegex.test(data.last_name)) errors.push("Last name is not valid.");
  if (!addressRegex.test(data.address)) errors.push("Address is not valid.");
  if (!mobileRegex.test(data.mobile)) errors.push("Mobile number is not valid.");
  if (!emailRegex.test(data.email)) errors.push("Email is not valid.");
  if (!eircodeRegex.test(data.eircode)) errors.push("Eircode is not valid.");

  if (!applianceTypeRegex.test(data.appliance_type) || !applianceTypes.includes(data.appliance_type)) {
    errors.push("Appliance type is not valid.");
  }

  if (!brandRegex.test(data.brand)) errors.push("Brand is not valid.");
  if (!modelRegex.test(data.model_number)) errors.push("Model number is not valid.");
  if (!serialRegex.test(data.serial_number)) errors.push("Serial number is not valid.");

  if (!realDate(data.purchase_date)) errors.push("Purchase date is not valid.");
  if (!realDate(data.warranty_expiration_date)) errors.push("Warranty expiration date is not valid.");

  if (realDate(data.purchase_date) && realDate(data.warranty_expiration_date)) {
    const purchaseDate = new Date(data.purchase_date + "T00:00:00Z");
    const warrantyDate = new Date(data.warranty_expiration_date + "T00:00:00Z");

    if (warrantyDate < purchaseDate) {
      errors.push("Warranty expiration date cannot be before purchase date.");
    }
  }

  if (!costRegex.test(data.cost) || Number(data.cost) <= 0) {
    errors.push("Cost must be a positive number with a maximum of 2 decimal places.");
  }

  return { ok: errors.length === 0, errors, data };
}