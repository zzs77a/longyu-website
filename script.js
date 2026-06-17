const copyButton = document.querySelector("#copyInquiry");

copyButton?.addEventListener("click", async () => {
  const form = copyButton.closest("form");
  const values = new FormData(form);
  const message = [
    "Inquiry for Longyu Rubber Machinery Co., Ltd.",
    "",
    `Name / Company: ${values.get("name") || ""}`,
    `Email / WhatsApp: ${values.get("contact") || ""}`,
    `Product Needed: ${values.get("product") || ""}`,
    "",
    "Message:",
    values.get("message") || "",
  ].join("\n");

  try {
    await navigator.clipboard.writeText(message);
    copyButton.textContent = "已复制";
    window.setTimeout(() => {
      copyButton.textContent = "复制询盘信息";
    }, 1800);
  } catch {
    copyButton.textContent = "请手动复制";
    window.setTimeout(() => {
      copyButton.textContent = "复制询盘信息";
    }, 1800);
  }
});
