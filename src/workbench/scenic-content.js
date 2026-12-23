// 共用发布记录按条目筛选。MCP 页面仍展示原站的完整协议。
export function scenicText(text) {
  return text
    .split('\n')
    .filter((line) => !/记事|纪事|台[账帐]|绩效|薪酬|基础工资|扣分|加分|atomic_record_/i.test(line))
    .join('\n');
}

export function scenicSearchText(id, markdown) {
  if (id.startsWith('mcp/tools/atomic_record_')) return '';
  return id === 'mcp' || id.startsWith('mcp/') ? scenicText(markdown) : markdown;
}
