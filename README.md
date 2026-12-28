# 法學期刊引註格式凡例：結構化資料

Structured data of the _Law Journals Citation Style Guide_ (non-official translation), jointly developed by the four [TSSCI](https://www.ncl.edu.tw/en/XMDoc/Cont?XsmSId=0Q067834623618054173&SId=0Q084434995577191796&sq=) tier 1 law journals in Taiwan.

本專案將臺灣四本法律學門 [TSSCI](https://www.hss.ntu.edu.tw/zh-tw/thcitssci/45) 一級期刊共同制定的〈國科會人文處法律學門 TSSCI 一級期刊統一格式：法學期刊引註格式凡例（最後修訂時間：2026 年 05 月 18 日）〉（下稱《凡例》）整理為 JSON，供網站與引註工具使用。若只想查閱內容，請見[線上查閱網站](https://dev.jurahare.org/taiwan-law-journals-citation-reader)。

> 本專案不是由國科會法律學門或各期刊編製。如有疑義，請以[官方公告文件](https://drive.google.com/drive/u/0/folders/15uWIodb8D7JFNnkctlm2OcJ4TWUha6dv)為準。

## 檔案

| 檔案                                                     | 內容                                                                       |
| -------------------------------------------------------- | -------------------------------------------------------------------------- |
| [`data/citation-style.json`](data/citation-style.json)   | 《凡例》規則，包含格式說明、範例，以及本專案所為更正或註記                 |
| [`data/citation-format.json`](data/citation-format.json) | 以變數標記的格式樣板，由本專案自行解析，不是《凡例》原文。已凍結，不再增補 |
| [`data/journals.json`](data/journals.json)               | 四本期刊的名稱，以及各自公告《凡例》的網址                                 |
| [`docs/DIFF.md`](docs/DIFF.md)                           | 四本期刊各自公告的版本，與通用版的差異                                     |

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

## 期刊的欄位

| 欄位        | 內容                                                                             |
| ----------- | -------------------------------------------------------------------------------- |
| `id`        | 本專案所用的代碼，供程式辨識                                                     |
| `name`      | 期刊名稱                                                                         |
| `sourceURI` | 該刊公告《凡例》的網址。中研院法學期刊的檔名原本就是 `example.pdf`，並非佔位文字 |
| `issn`      | ISSN                                                                             |
| `doi`       | 期刊的 DOI；沒有者為 `null`                                                      |

## 使用方式

```sh
pnpm add github:jurahare/taiwan-law-journals-citation-data#v1.2.0
```

```js
import style from 'taiwan-law-journals-citation-data/citation-style.json' with { type: 'json' }
```

## 已知限制

- 〈7. 致謝〉一章未納入。
- 少數文字經過整理，不是逐字照錄：3.4 與 3.6 的方括號說明改列為獨立一項；5.3、5.7 的組別名稱調整了標點。
- 部分標點未逐字保留原文，例如直引號改為彎引號、補上句末句號。

## 版本

採語意化版本：欄位的刪除、改名或意義變更為 major，新增檔案、欄位或規則為 minor，內容更正為 patch。

## 授權

本專案的程式，以及本專案撰寫的更正、說明與格式樣板，採 [MIT License](LICENSE)。惟《凡例》原文的權利，屬於原制定者，不在此授權範圍內。
