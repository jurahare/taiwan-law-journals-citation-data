# 貢獻指南

1. 請使用 Conventional Commits，commit message 應使用英文。
2. `data/citation-style.json` 只記錄《凡例》既有的文字，不拆解欄位；`data/citation-format.json` 的格式樣板已凍結，不再增補。
3. 原文有明顯誤植時，逕行更正，並在 `corrections` 記載原文與理由。疑義涉及規則實質內容時，不改內文，僅以 `webNote` 說明。
4. 內嵌 HTML 僅允許 `span`（class：`smallcaps`、`italic`、`underline`、`ja-text`；可加 `lang`）、`sup`、`a`。
5. 日文文獻的全形／半形符號不可替換；修改後請檢視 `—`／`ー`／`一` 與 `・`。
6. 提交前執行 `node --test "test/*.test.mjs"`，不需安裝套件。
