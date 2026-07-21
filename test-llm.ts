import { invokeLLM } from "./server/_core/llm";

const res = await invokeLLM({
  messages: [
    { role: "system", content: "You are a geopolitical news entity extractor. Return JSON only." },
    { role: "user", content: "Extract entities. Return JSON with keys: persons, organizations, locations, facilities, events (each an array of strings).\nTitle: Israeli strike hits Hezbollah position near Beirut\nContent: The IDF confirmed the operation targeting a weapons depot." },
  ],
  response_format: {
    type: "json_schema",
    json_schema: {
      name: "entities",
      strict: true,
      schema: {
        type: "object",
        properties: {
          persons: { type: "array", items: { type: "string" } },
          organizations: { type: "array", items: { type: "string" } },
          locations: { type: "array", items: { type: "string" } },
          facilities: { type: "array", items: { type: "string" } },
          events: { type: "array", items: { type: "string" } },
        },
        required: ["persons", "organizations", "locations", "facilities", "events"],
        additionalProperties: false,
      },
    },
  },
});

console.log("raw:", res.choices[0].message.content);
console.log("parsed:", JSON.parse(res.choices[0].message.content));
process.exit(0);