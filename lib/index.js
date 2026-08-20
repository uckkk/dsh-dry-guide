import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "晾晒烘干指南";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "dry_guide",
    description: "晾晒烘干指南：按参数返回明确建议。",
    parameters: {"fabric":{"type":"string","description":"面料：棉/羊毛/丝绸/化纤/牛仔/针织，默认棉"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const fabric = a.fabric || "棉";
  const t = {
    "棉": "可烘干（中温）或自然晾晒",
    "羊毛": "平铺晾干，忌悬挂（拉伸变形）忌烘干",
    "丝绸": "阴凉处悬挂晾干，忌暴晒忌烘干",
    "化纤": "低温烘干或阴干，忌高温（起球变形）",
    "牛仔": "反晒防褪色，首次冷水固色",
    "针织": "平铺晾干防变形",
  }[fabric] || "按洗标执行";
  return { output: { fabric, method: t, note: "烘干收缩风险：羊毛最大、棉次之；浅色反晒防发黄；深色反晒防褪色。" } };
})(args),
  }));
}

export { apply, inject, name };
