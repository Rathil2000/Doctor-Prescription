// export default function formatReadableTime(dateString) {
//   const date = new Date(dateString);
//   const now = new Date();

//   const options = { hour: "numeric", minute: "2-digit", hour12: true };
//   const timePart = date.toLocaleTimeString("en-US", options);

//   // Today
//   if (
//     date.getDate() === now.getDate() &&
//     date.getMonth() === now.getMonth() &&
//     date.getFullYear() === now.getFullYear()
//   ) {
//     return `Today ${timePart}`;
//   }

//   // Tomorrow
//   const tomorrow = new Date();
//   tomorrow.setDate(now.getDate() + 1);

//   if (
//     date.getDate() === tomorrow.getDate() &&
//     date.getMonth() === tomorrow.getMonth() &&
//     date.getFullYear() === tomorrow.getFullYear()
//   ) {
//     return `Tomorrow ${timePart}`;
//   }

//   // Other days → Weekday Name
//   const dayName = date.toLocaleDateString("en-US", { weekday: "short" }); // Mon, Tue, Wed...
//   return `${dayName} ${timePart}`;
// }



export default function formatReadableTime(dateString) {
  const date = new Date(dateString);

  const options = { hour: "numeric", minute: "2-digit", hour12: true };
  return date.toLocaleTimeString("en-US", options); 
}

export function convertToDateTime(time12h) {
  // Example input: "07:14 PM"
  const [time, modifier] = time12h.split(" "); // ["07:14", "PM"]
  let [hours, minutes] = time.split(":");

  // Convert to 24-hour format
  if (modifier.toUpperCase() === "PM" && hours !== "12") {
    hours = String(parseInt(hours) + 12);
  }
  if (modifier.toUpperCase() === "AM" && hours === "12") {
    hours = "00";
  }

  // Build today's date
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");

  // Final formatted datetime: YYYY-MM-DD HH:MM:SS
  return `${yyyy}-${mm}-${dd} ${hours}:${minutes}:40`;
}

