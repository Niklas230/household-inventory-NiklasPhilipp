//cleans one input v. before it is used by server
export function cleanString(value) {
  if (value === undefined || value === null) {
    return "";
  }
//remove extra spaces and angle brackets to reduce xxs risk
  return String(value)
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[<>]/g, "");
}

//cleans every field send rom form
export function cleanData(data) {
  const cleaned = {};

  for (const key in data) {
    cleaned[key] = cleanString(data[key]);
  }

  return cleaned;
}