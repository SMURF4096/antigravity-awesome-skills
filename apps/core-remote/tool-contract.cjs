const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const { canonicalJson } = require("../../tools/lib/aas-v1/canonical-json");

// Complete canonical tools/list for the selected release runtime.
const legacyHashes = [
  "b75ca52eca7eff17f9c27521c8cb5ba07766fbab01e4ef29bc24e3e42e61d385",
  "c8f02da2679334160bed3c540bf8b9acf861a3252a5dc7ce14b3855125209271",
];
const preSnapshotTopicHashes = [
  "015effb385cdf2ad30431c199c6f1b790a63eea9c2ccdb6b2cb8d6983f8d216a",
  "42ac6816a415fd42e7aa4f64f8f8f144b70b17581b1851683d0f792dc071905b",
];
const topicHashes = [
  "42190a8362fb5ac469623cc6e0838e33229ce7e3c48ec095163f135b41265446",
  "4073da31551d730de58b5f3f2d29034771cdb97326245fb6026f6b350eb2f6b7",
];

const strictReadHashes = [
  "38ea04ee9f4134e77d7c3bbb7ee624f3ae716795813ff34c15ebf8640836a6ac",
  "ff853f85a47e5152e5eef22bfccd5a0a036fea3209ffcec8f2827149d9a4449a",
];

function assertToolContract(tools, product = false) {
  assert.equal(tools.length, product ? 11 : 9);
  if (product) {
    const launch = tools.at(-1);
    assert.deepEqual(Object.keys(launch).sort(), ["_meta", "annotations", "description", "icons", "inputSchema", "name", "title"]);
    assert.equal(launch.name, "open_aas_core");
    assert.equal(launch.title, "AAS Core");
    const icon = require("node:fs").readFileSync(require("node:path").join(__dirname, "dashboard/icon.png"));
    assert.deepEqual(launch.icons, [{
      src: "data:image/png;base64," + icon.toString("base64"), mimeType: "image/png", sizes: ["48x48"],
    }]);
    assert.equal(launch.description, "Browse the AAS catalog, compare skills and prepare a stack.");
    assert.deepEqual(launch.annotations, tools[0].annotations);
    assert.deepEqual(launch.inputSchema, { type: "object", properties: {}, additionalProperties: false });
    assert.deepEqual(launch._meta, {
      ui: { resourceUri: "ui://aas-core/dashboard.html", visibility: ["app"] },
      "openai/ui": { entrypoints: [{ type: "global" }, { type: "thread" }] },
    });
    tools = tools.slice(0, -1);
  }
  const hash = createHash("sha256").update(canonicalJson(tools)).digest("hex");
  const { topicSearch, durableSessions, strictReadIds } = require("./dist/build-receipt.json");
  const hashes = strictReadIds ? strictReadHashes : durableSessions ? topicHashes : topicSearch ? preSnapshotTopicHashes : legacyHashes;
  assert.equal(hash, hashes[Number(product)], "Published MCP tool definitions changed");
}

module.exports = { assertToolContract };
