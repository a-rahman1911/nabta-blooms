export const handler = async (event) => {
  const { payload } = JSON.parse(event.body);
  const d = payload.data || {};

  const text = (v) => [{ text: { content: (v || "").toString().slice(0, 2000) } }];

  const properties = {
    "Business Name": { title: text(d.biz_name || "بدون اسم") },
    "Contact": { rich_text: text(d.contact_name) },
    "Country": { rich_text: text(d.country) },
    "City": { rich_text: text(d.city) },
    "Notes": { rich_text: text(d.notes) },
    "Status": { select: { name: "New" } },
    "Source": { select: { name: "Website" } },
  };

  if (d.email) properties["Email"] = { email: d.email };
  if (d.phone) properties["Phone"] = { phone_number: d.phone };
  if (d.business_type) properties["Business Type"] = { select: { name: d.business_type } };
  if (d.quantity) properties["Quantity"] = { select: { name: d.quantity } };
  if (d.timeline) properties["Timeline"] = { select: { name: d.timeline } };
  if (d.collections) {
    properties["Collections"] = {
      multi_select: d.collections
        .toString()
        .split(",")
        .map((c) => ({ name: c.trim() }))
        .filter((c) => c.name),
    };
  }

  const res = await fetch("https://api.notion.com/v1/pages", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.NOTION_TOKEN}`,
      "Notion-Version": "2022-06-28",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      parent: { database_id: process.env.NOTION_DATABASE_ID },
      properties,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    console.error("Notion sync failed:", res.status, err);
    return { statusCode: 500, body: "Notion sync failed" };
  }

  console.log("Lead synced to Notion:", d.biz_name);
  return { statusCode: 200, body: "OK" };
};
