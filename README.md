# 法學期刊引註格式凡例：結構化資料

Structured data of the _Law Journals Citation Style Guide_ (non-official translation), jointly developed by the four TSSCI tier 1 law journals in Taiwan.

本專案將臺灣四本法律學門 TSSCI 一級期刊共同制定的〈國科會人文處法律學門 TSSCI 一級期刊統一格式：法學期刊引註格式凡例（最後修訂時間：2026 年 05 月 18 日）〉（下稱《凡例》）整理為 JSON，供網站與引註工具使用。若只想查閱內容，請見[線上查閱網站](https://dev.jurahare.org/taiwan-law-journals-citation-reader)。

> 本專案不是由國科會或各期刊提供。如有疑義，請以[官方公告文件](https://drive.google.com/drive/u/0/folders/15uWIodb8D7JFNnkctlm2OcJ4TWUha6dv)為準。

## 檔案

| 檔案                                                     | 內容                                                   |
| -------------------------------------------------------- | ------------------------------------------------------ |
| [`data/citation-style.json`](data/citation-style.json)   | 《凡例》的規則與範例，以及本專案的更正與說明           |
| [`data/citation-format.json`](data/citation-format.json) | 以變數標記的格式樣板，是本專案的拆解，不是《凡例》原文 |
| [`docs/DIFF.md`](docs/DIFF.md)                           | 四本期刊各自公告的版本與通用版的差異                   |

## 規則的欄位

| 欄位                  | 內容                      |
| --------------------- | ------------------------- |
| `code`、`name`        | 條號與標題                |
| `description`         | 說明                      |
| `example`             | 範例                      |
| `multipleTypeExample` | 分組的範例，`type` 為組別 |
| `corrections`         | 對原文誤植的更正          |
| `webNote`             | 不涉及更正的說明          |
| `rule`                | 下層規則                  |

`description` 與範例可能含有 HTML 標籤 `span`、`sup`、`a`，用來標示小型大寫字、斜體、日文等。

`corrections` 的每一項如下。以 `original` 換回 `corrected`，即為原文：

```json
{
  "field": "example",
  "original": "Dienst-und",
  "corrected": "Dienst- und",
  "reason": "…"
}
```

`field` 為 `example` 時，也包括 `multipleTypeExample` 中的範例。`corrected` 為陣列時，表示將原文分為相鄰的數項。

## 使用方式

```sh
pnpm add github:jurahare/taiwan-law-journals-citation-data#v1.0.0
```

```js
import style from 'taiwan-law-journals-citation-data/citation-style.json' with { type: 'json' }
```

## 已知限制

- 〈7. 致謝〉一章未納入。
- 下列規則的 `description` 沒有收錄格式說明，待對照原文件確認並補入：4.3 至 4.10、4.11.1、4.11.2、4.12、4.13、5.9、6.2.1 至 6.2.3、6.5、6.6、6.13。在此之前，`citation-format.json` 有相應的樣板可供參考。
- `docs/DIFF.md` 所列「各版共有的問題」，尚未全部反映於 `corrections`。

## 版本

採語意化版本：欄位的刪除、改名或意義變更為 major，新增欄位或規則為 minor，內容更正為 patch。

## 授權

本專案的程式，以及本專案撰寫的更正、說明與格式樣板，採 [MIT License](LICENSE)。《凡例》原文的權利屬於原制定者，不在此授權範圍內。
