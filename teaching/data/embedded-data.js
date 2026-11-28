/* 自动生成：源数据以 data/*.json 为准，本文件仅用于 file:// 双击打开时的离线兜底。
 * 修改 JSON 后请重新运行 work/build_data.py。 */
window.TUDONG_DATA = {
  "partMap": {
    "schemaVersion": "1.0",
    "caseId": "butterfly-zpt20",
    "caseName": "蝶阀（ZPT20）图纸—模型联动映射",
    "model": {
      "rootPath": [
        "55"
      ],
      "viewerFile": "viewer/butterfly-viewer.html",
      "sourceFile": "model-view/蝴蝶阀.html",
      "sourceSha256": "99625a2288c7fc7b60aa8e43eaede6677a3251cffe23572ea528ab398377a28b",
      "instanceCount": 16,
      "viewerCopyright": "ZWSOFT（中望软件）导出查看器，保留原有版权标识"
    },
    "drawing": {
      "file": "assets/butterfly_valve_drawing.jpg",
      "width": 1764,
      "height": 1280,
      "source": "合肥工业大学机械制图教材蝶阀（ZPT20）装配图，保留原署名",
      "hotspotUnit": "像素坐标，与 SVG viewBox=0 0 1764 1280 对齐，随图等比缩放不漂移"
    },
    "statusLegend": {
      "verified": "已通过查看器高亮或单独显示实测",
      "name-matched": "模型树名称与图纸明细对应，未出几何/规格结论",
      "candidate": "候选路径，模型为标准件英文名，需人工复核",
      "conflict": "图纸文字与模型名称存在规格差异，仅记录不得断言模型错误"
    },
    "parts": [
      {
        "partId": "part_01",
        "drawingIndex": 1,
        "drawingName": "阀体",
        "modelName": "阀体",
        "paths": [
          [
            "55",
            "309"
          ]
        ],
        "core": true,
        "quantity": 1,
        "material": "HT200",
        "standard": "",
        "status": "verified",
        "evidence": "evidence/06_highlight_body.png 程序高亮已验证",
        "note": "箱体类主体零件，容纳阀门与传动件。",
        "hotspots": [
          {
            "zone": "bom",
            "shape": "rect",
            "x": 1000,
            "y": 995,
            "w": 48,
            "h": 28
          },
          {
            "zone": "view",
            "shape": "circle",
            "x": 1020,
            "y": 565,
            "r": 22
          }
        ]
      },
      {
        "partId": "part_02",
        "drawingIndex": 2,
        "drawingName": "阀门",
        "modelName": "阀门",
        "paths": [
          [
            "55",
            "261"
          ]
        ],
        "core": true,
        "quantity": 1,
        "material": "Q235 A",
        "standard": "",
        "status": "name-matched",
        "evidence": "模型树中文名称与明细栏一致",
        "note": "启闭件，随阀杆转动控制通路。",
        "hotspots": [
          {
            "zone": "bom",
            "shape": "rect",
            "x": 1000,
            "y": 971,
            "w": 48,
            "h": 28
          },
          {
            "zone": "view",
            "shape": "circle",
            "x": 1020,
            "y": 525,
            "r": 22
          }
        ]
      },
      {
        "partId": "part_03",
        "drawingIndex": 3,
        "drawingName": "阀杆",
        "modelName": "阀杆",
        "paths": [
          [
            "55",
            "237"
          ]
        ],
        "core": true,
        "quantity": 1,
        "material": "45",
        "standard": "",
        "status": "verified",
        "evidence": "evidence/final_checks.json pick 事件已验证",
        "note": "传递运动、带动阀门转动的轴类零件。",
        "hotspots": [
          {
            "zone": "bom",
            "shape": "rect",
            "x": 1000,
            "y": 945,
            "w": 48,
            "h": 28
          },
          {
            "zone": "view",
            "shape": "circle",
            "x": 1020,
            "y": 480,
            "r": 22
          }
        ]
      },
      {
        "partId": "part_04",
        "drawingIndex": 4,
        "drawingName": "铆钉 4×12",
        "modelName": "cone head rivets gb_GB_CONNECTING_PIECE_RIVET_CHR 4X12",
        "paths": [
          [
            "55",
            "209"
          ],
          [
            "55",
            "278"
          ]
        ],
        "core": false,
        "quantity": 2,
        "material": "ML20",
        "standard": "GB/T 868—1986",
        "status": "candidate",
        "evidence": "模型含两个同名铆钉实例；方案文档曾暂写“销钉”，图纸明细栏为“铆钉”，以图纸为准",
        "note": "标准件，两个实例路径均映射到本项，需人工再复核。",
        "hotspots": [
          {
            "zone": "bom",
            "shape": "rect",
            "x": 1000,
            "y": 918,
            "w": 48,
            "h": 28
          }
        ]
      },
      {
        "partId": "part_05",
        "drawingIndex": 5,
        "drawingName": "垫片",
        "modelName": "垫片",
        "paths": [
          [
            "55",
            "285"
          ]
        ],
        "core": false,
        "quantity": 1,
        "material": "工业用纸",
        "standard": "",
        "status": "name-matched",
        "evidence": "模型树中文名称与明细栏一致",
        "note": "密封垫片，材料为工业用纸。",
        "hotspots": [
          {
            "zone": "bom",
            "shape": "rect",
            "x": 1000,
            "y": 888,
            "w": 48,
            "h": 28
          }
        ]
      },
      {
        "partId": "part_06",
        "drawingIndex": 6,
        "drawingName": "螺钉 M5×55",
        "modelName": "slotted pan head screws gb_GB_FASTENER_SCREWS_NCHB M5X50-50-C",
        "paths": [
          [
            "55",
            "219"
          ],
          [
            "55",
            "230"
          ],
          [
            "55",
            "247"
          ]
        ],
        "core": false,
        "quantity": 3,
        "material": "35",
        "standard": "GB/T 67—2008",
        "status": "conflict",
        "evidence": "图纸标注 M5×55，模型名称为 M5×50；属文字与名称不一致，未测量几何不得断言模型错误",
        "note": "三个开槽盘头螺钉实例；长度规格差异保留待核对。",
        "hotspots": [
          {
            "zone": "bom",
            "shape": "rect",
            "x": 1000,
            "y": 856,
            "w": 48,
            "h": 28
          }
        ]
      },
      {
        "partId": "part_07",
        "drawingIndex": 7,
        "drawingName": "盖板",
        "modelName": "盖板",
        "paths": [
          [
            "55",
            "254"
          ]
        ],
        "core": false,
        "quantity": 1,
        "material": "Q235 A",
        "standard": "",
        "status": "name-matched",
        "evidence": "模型树中文名称与明细栏一致",
        "note": "端部盖板，由三件 M5 螺钉紧固。",
        "hotspots": [
          {
            "zone": "bom",
            "shape": "rect",
            "x": 1000,
            "y": 824,
            "w": 48,
            "h": 28
          }
        ]
      },
      {
        "partId": "part_08",
        "drawingIndex": 8,
        "drawingName": "键 4×5×13",
        "modelName": "woodruff keys gb_GB_CONNECTING_PIECE_KEYS_HK 3.0x5.0x13",
        "paths": [
          [
            "55",
            "326"
          ]
        ],
        "core": false,
        "quantity": 1,
        "material": "45",
        "standard": "GB/T 1099.1—2003",
        "status": "conflict",
        "evidence": "图纸标注 4×5×13，模型名称为 3.0×5.0×13；规格文字差异保留待核对",
        "note": "连接传动件的键，规格差异仅记录、不在讲解中给出肯定结论。",
        "hotspots": [
          {
            "zone": "bom",
            "shape": "rect",
            "x": 1000,
            "y": 792,
            "w": 48,
            "h": 28
          }
        ]
      },
      {
        "partId": "part_09",
        "drawingIndex": 9,
        "drawingName": "螺母 M10",
        "modelName": "hex nuts_ style 1-grades ab gb_GB_FASTENER_NUT_SNAB1 M10-C",
        "paths": [
          [
            "55",
            "197"
          ]
        ],
        "core": false,
        "quantity": 1,
        "material": "35",
        "standard": "GB/T 6170—2000",
        "status": "name-matched",
        "evidence": "模型标准件名含 M10，与明细规格标注对应",
        "note": "六角螺母，用于传动端锁紧。",
        "hotspots": [
          {
            "zone": "bom",
            "shape": "rect",
            "x": 1000,
            "y": 759,
            "w": 48,
            "h": 28
          }
        ]
      },
      {
        "partId": "part_10",
        "drawingIndex": 10,
        "drawingName": "齿轮",
        "modelName": "齿轮",
        "paths": [
          [
            "55",
            "302"
          ]
        ],
        "core": true,
        "quantity": 1,
        "material": "45",
        "standard": "",
        "status": "verified",
        "evidence": "evidence/07_isolate_gear.png 单独显示已验证",
        "note": "齿轮参数 m=1.5、z=16，与齿杆啮合实现传动。",
        "hotspots": [
          {
            "zone": "bom",
            "shape": "rect",
            "x": 1000,
            "y": 727,
            "w": 48,
            "h": 28
          },
          {
            "zone": "view",
            "shape": "circle",
            "x": 745,
            "y": 175,
            "r": 30
          }
        ]
      },
      {
        "partId": "part_11",
        "drawingIndex": 11,
        "drawingName": "阀盖",
        "modelName": "阀盖",
        "paths": [
          [
            "55",
            "315"
          ]
        ],
        "core": false,
        "quantity": 1,
        "material": "HT200",
        "standard": "",
        "status": "name-matched",
        "evidence": "模型树中文名称与明细栏一致",
        "note": "盖类零件，与阀体合围成内腔。",
        "hotspots": [
          {
            "zone": "bom",
            "shape": "rect",
            "x": 1000,
            "y": 694,
            "w": 48,
            "h": 28
          }
        ]
      },
      {
        "partId": "part_12",
        "drawingIndex": 12,
        "drawingName": "螺钉 M5×10",
        "modelName": "slotted set screws withlong dog point gb_GB_FASTENER_SCREWS_NLCB M5X10-C",
        "paths": [
          [
            "55",
            "295"
          ]
        ],
        "core": false,
        "quantity": 1,
        "material": "35",
        "standard": "GB/T 75—1985",
        "status": "name-matched",
        "evidence": "模型标准件名含 M5X10，端部具体形式仍需人工核对",
        "note": "长圆柱端紧定螺钉。",
        "hotspots": [
          {
            "zone": "bom",
            "shape": "rect",
            "x": 1000,
            "y": 662,
            "w": 48,
            "h": 28
          }
        ]
      },
      {
        "partId": "part_13",
        "drawingIndex": 13,
        "drawingName": "齿杆",
        "modelName": "齿条",
        "paths": [
          [
            "55",
            "267"
          ]
        ],
        "core": true,
        "quantity": 1,
        "material": "45",
        "standard": "",
        "status": "name-matched",
        "evidence": "模型名为“齿条”，与图纸“齿杆”建立别名；参数 m=1.5、z=10",
        "note": "齿条（齿杆）与齿轮啮合，把直线运动与转动相互转换。",
        "hotspots": [
          {
            "zone": "bom",
            "shape": "rect",
            "x": 1000,
            "y": 628,
            "w": 48,
            "h": 28
          },
          {
            "zone": "view",
            "shape": "circle",
            "x": 560,
            "y": 175,
            "r": 30
          }
        ]
      }
    ]
  },
  "facts": {
    "schemaVersion": "1.0",
    "caseId": "butterfly-zpt20",
    "note": "只收录可在图纸、模型树或实测记录中核对的事实；课件 sourceIds 必须引用本清单内的 id。status=pending 表示存在未决差异，禁止讲成肯定结论。",
    "facts": [
      {
        "id": "drawing-title",
        "type": "drawing",
        "status": "checked",
        "text": "图纸为蝶阀（型号 ZPT20）装配图，标题栏署名合肥工业大学，全图共 1 张。",
        "source": "装配图标题栏"
      },
      {
        "id": "drawing-tech-1",
        "type": "drawing",
        "status": "checked",
        "text": "技术要求 1：装配后各运动零件动作应轻便、灵活，不得有卡住现象。",
        "source": "装配图技术要求"
      },
      {
        "id": "drawing-tech-2",
        "type": "drawing",
        "status": "checked",
        "text": "技术要求 2：各接头密封处不得有泄漏现象。",
        "source": "装配图技术要求"
      },
      {
        "id": "drawing-view-aa",
        "type": "drawing",
        "status": "checked",
        "text": "图纸含 A—A 剖视图，用于表达内部装配关系；网页中的空间剖切仅为示意，未经校准不等同于 A—A 剖视。",
        "source": "装配图视图标注"
      },
      {
        "id": "drawing-view-bb",
        "type": "drawing",
        "status": "checked",
        "text": "图纸含 B—B 视图，与主视图、A—A 剖视图共同表达零件位置与装配关系。",
        "source": "装配图视图标注"
      },
      {
        "id": "drawing-bom-01",
        "type": "bom",
        "status": "checked",
        "text": "序号 1 阀体，数量 1，材料 HT200。",
        "source": "明细栏第 1 行"
      },
      {
        "id": "drawing-bom-02",
        "type": "bom",
        "status": "checked",
        "text": "序号 2 阀门，数量 1，材料 Q235 A。",
        "source": "明细栏第 2 行"
      },
      {
        "id": "drawing-bom-03",
        "type": "bom",
        "status": "checked",
        "text": "序号 3 阀杆，数量 1，材料 45 钢。",
        "source": "明细栏第 3 行"
      },
      {
        "id": "drawing-bom-04",
        "type": "bom",
        "status": "checked",
        "text": "序号 4 铆钉 4×12，数量 2，材料 ML20，代号 GB/T 868—1986。",
        "source": "明细栏第 4 行"
      },
      {
        "id": "drawing-bom-05",
        "type": "bom",
        "status": "checked",
        "text": "序号 5 垫片，数量 1，材料工业用纸。",
        "source": "明细栏第 5 行"
      },
      {
        "id": "drawing-bom-06",
        "type": "bom",
        "status": "pending",
        "text": "序号 6 螺钉 M5×55，数量 3，材料 35，代号 GB/T 67—2008；模型名称写作 M5×50，长度规格待核对。",
        "source": "明细栏第 6 行 / 模型树"
      },
      {
        "id": "drawing-bom-07",
        "type": "bom",
        "status": "checked",
        "text": "序号 7 盖板，数量 1，材料 Q235 A。",
        "source": "明细栏第 7 行"
      },
      {
        "id": "drawing-bom-08",
        "type": "bom",
        "status": "pending",
        "text": "序号 8 键 4×5×13，数量 1，材料 45 钢，代号 GB/T 1099.1—2003；模型名称写作 3.0×5.0×13，规格待核对。",
        "source": "明细栏第 8 行 / 模型树"
      },
      {
        "id": "drawing-bom-09",
        "type": "bom",
        "status": "checked",
        "text": "序号 9 螺母 M10，数量 1，材料 35，代号 GB/T 6170—2000。",
        "source": "明细栏第 9 行"
      },
      {
        "id": "drawing-bom-10",
        "type": "bom",
        "status": "checked",
        "text": "序号 10 齿轮，数量 1，材料 45 钢，参数 m=1.5、z=16。",
        "source": "明细栏第 10 行"
      },
      {
        "id": "drawing-bom-11",
        "type": "bom",
        "status": "checked",
        "text": "序号 11 阀盖，数量 1，材料 HT200。",
        "source": "明细栏第 11 行"
      },
      {
        "id": "drawing-bom-12",
        "type": "bom",
        "status": "checked",
        "text": "序号 12 螺钉 M5×10，数量 1，材料 35，代号 GB/T 75—1985。",
        "source": "明细栏第 12 行"
      },
      {
        "id": "drawing-bom-13",
        "type": "bom",
        "status": "checked",
        "text": "序号 13 齿杆，数量 1，材料 45 钢，参数 m=1.5、z=10。",
        "source": "明细栏第 13 行"
      },
      {
        "id": "model-part-01",
        "type": "model",
        "status": "checked",
        "text": "模型树存在“阀体”，路径 55/309，程序高亮实测通过。",
        "source": "模型树 / evidence/06_highlight_body.png"
      },
      {
        "id": "model-part-02",
        "type": "model",
        "status": "checked",
        "text": "模型树存在“阀门”，路径 55/261。",
        "source": "模型树"
      },
      {
        "id": "model-part-03",
        "type": "model",
        "status": "checked",
        "text": "模型树存在“阀杆”，路径 55/237，选择事件实测通过。",
        "source": "模型树 / evidence/final_checks.json"
      },
      {
        "id": "model-part-04",
        "type": "model",
        "status": "pending",
        "text": "模型树有两个 cone head rivets 4X12 实例（55/209、55/278），候选对应铆钉 4×12，待人工复核。",
        "source": "模型树"
      },
      {
        "id": "model-part-05",
        "type": "model",
        "status": "checked",
        "text": "模型树存在“垫片”，路径 55/285。",
        "source": "模型树"
      },
      {
        "id": "model-part-06",
        "type": "model",
        "status": "pending",
        "text": "模型树有三个 M5X50 开槽盘头螺钉实例（55/219、230、247），与图纸 M5×55 存在名称差异。",
        "source": "模型树"
      },
      {
        "id": "model-part-07",
        "type": "model",
        "status": "checked",
        "text": "模型树存在“盖板”，路径 55/254。",
        "source": "模型树"
      },
      {
        "id": "model-part-08",
        "type": "model",
        "status": "pending",
        "text": "模型树 woodruff key 3.0x5.0x13（55/326），与图纸键 4×5×13 存在名称差异。",
        "source": "模型树"
      },
      {
        "id": "model-part-09",
        "type": "model",
        "status": "checked",
        "text": "模型树存在 GB 六角螺母 M10 实例，路径 55/197。",
        "source": "模型树"
      },
      {
        "id": "model-part-10",
        "type": "model",
        "status": "checked",
        "text": "模型树存在“齿轮”，路径 55/302，单独显示实测通过。",
        "source": "模型树 / evidence/07_isolate_gear.png"
      },
      {
        "id": "model-part-11",
        "type": "model",
        "status": "checked",
        "text": "模型树存在“阀盖”，路径 55/315。",
        "source": "模型树"
      },
      {
        "id": "model-part-12",
        "type": "model",
        "status": "checked",
        "text": "模型树存在 GB 长圆柱端紧定螺钉 M5X10 实例，路径 55/295。",
        "source": "模型树"
      },
      {
        "id": "model-part-13",
        "type": "model",
        "status": "checked",
        "text": "模型树存在“齿条”，路径 55/267，与图纸“齿杆”建立别名对应。",
        "source": "模型树"
      },
      {
        "id": "model-viewer-offline",
        "type": "model",
        "status": "checked",
        "text": "三维查看器为自包含 HTML，本地打开无外部网络请求，共读取到 16 个零件实例。",
        "source": "evidence/final_checks.json"
      },
      {
        "id": "model-section-demo",
        "type": "model",
        "status": "checked",
        "text": "查看器空间剖切可实际切开模型，但未与图纸 A—A/B—B 校准，只能作为内部结构观察的示意。",
        "source": "evidence/09_section_cut.png"
      }
    ]
  },
  "schema": {
    "$schema": "http://json-schema.org/draft-07/schema#",
    "$id": "https://tudong-jixie.local/lesson.schema.json",
    "title": "图懂机械 互动课件校验规格",
    "type": "object",
    "additionalProperties": false,
    "required": [
      "schemaVersion",
      "caseId",
      "goal",
      "reviewStatus",
      "steps",
      "quiz",
      "uncertainties"
    ],
    "properties": {
      "schemaVersion": {
        "type": "string",
        "const": "1.0"
      },
      "caseId": {
        "type": "string",
        "const": "butterfly-zpt20"
      },
      "goal": {
        "type": "string",
        "minLength": 4,
        "maxLength": 120
      },
      "reviewStatus": {
        "type": "string",
        "enum": [
          "draft",
          "approved"
        ]
      },
      "aiGenerated": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "generator",
          "generatedAt"
        ],
        "properties": {
          "generator": {
            "type": "string"
          },
          "generatedAt": {
            "type": "string"
          },
          "promptRef": {
            "type": "string"
          },
          "reviewNote": {
            "type": "string"
          }
        }
      },
      "steps": {
        "type": "array",
        "minItems": 1,
        "maxItems": 8,
        "items": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "id",
            "text",
            "sourceIds",
            "action"
          ],
          "properties": {
            "id": {
              "type": "string",
              "pattern": "^s[0-9]+$"
            },
            "text": {
              "type": "string",
              "minLength": 4,
              "maxLength": 240
            },
            "sourceIds": {
              "type": "array",
              "minItems": 1,
              "maxItems": 4,
              "items": {
                "type": "string"
              },
              "description": "必须全部存在于 facts.json 的 id 集合中"
            },
            "action": {
              "type": "object",
              "additionalProperties": false,
              "required": [
                "type"
              ],
              "properties": {
                "type": {
                  "type": "string",
                  "enum": [
                    "highlight",
                    "isolate",
                    "showAll",
                    "view",
                    "explode",
                    "reset"
                  ]
                },
                "partId": {
                  "type": "string",
                  "pattern": "^part_(0[1-9]|1[0-3])$"
                },
                "view": {
                  "type": "string",
                  "enum": [
                    "Isometric",
                    "top",
                    "left",
                    "right",
                    "bottom",
                    "front",
                    "back"
                  ]
                },
                "amount": {
                  "type": "number",
                  "minimum": 0,
                  "maximum": 35,
                  "description": "爆炸幅度百分比，受上限 35 约束防止越界"
                }
              },
              "allOf": [
                {
                  "if": {
                    "properties": {
                      "type": {
                        "enum": [
                          "highlight",
                          "isolate"
                        ]
                      }
                    },
                    "required": [
                      "type"
                    ]
                  },
                  "then": {
                    "required": [
                      "partId"
                    ]
                  }
                },
                {
                  "if": {
                    "properties": {
                      "type": {
                        "enum": [
                          "view"
                        ]
                      }
                    },
                    "required": [
                      "type"
                    ]
                  },
                  "then": {
                    "required": [
                      "view"
                    ]
                  }
                },
                {
                  "if": {
                    "properties": {
                      "type": {
                        "enum": [
                          "explode"
                        ]
                      }
                    },
                    "required": [
                      "type"
                    ]
                  },
                  "then": {
                    "required": [
                      "amount"
                    ]
                  }
                }
              ]
            }
          }
        }
      },
      "quiz": {
        "type": "array",
        "minItems": 1,
        "maxItems": 10,
        "items": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "id",
            "question",
            "options",
            "answerIndex",
            "sourceIds",
            "explanation"
          ],
          "properties": {
            "id": {
              "type": "string",
              "pattern": "^q[0-9]+$"
            },
            "question": {
              "type": "string",
              "minLength": 4,
              "maxLength": 200
            },
            "options": {
              "type": "array",
              "minItems": 2,
              "maxItems": 6,
              "items": {
                "type": "string",
                "minLength": 1,
                "maxLength": 60
              }
            },
            "answerIndex": {
              "type": "integer",
              "minimum": 0
            },
            "sourceIds": {
              "type": "array",
              "minItems": 1,
              "items": {
                "type": "string"
              }
            },
            "explanation": {
              "type": "string",
              "minLength": 2,
              "maxLength": 240
            }
          }
        }
      },
      "uncertainties": {
        "type": "array",
        "maxItems": 10,
        "items": {
          "type": "string",
          "maxLength": 240
        }
      }
    }
  },
  "lessonIndex": {
    "schemaVersion": "1.0",
    "caseId": "butterfly-zpt20",
    "defaultLesson": "lesson-parts.json",
    "lessons": [
      {
        "file": "lesson-parts.json",
        "title": "课件一 · 认识零件组成",
        "goal": "把图纸序号对应到三维模型",
        "tag": "找零件"
      },
      {
        "file": "lesson-assembly.json",
        "title": "课件二 · 识别装配关系",
        "goal": "主要零件的相对装配位置",
        "tag": "看装配"
      },
      {
        "file": "lesson-section.json",
        "title": "课件三 · 空间剖切示意",
        "goal": "观察内部结构（非校准剖视）",
        "tag": "看内部"
      },
      {
        "file": "lesson-disasm.json",
        "title": "课件四 · 爆炸视图与零件组成",
        "goal": "爆炸视图下的零件组成与装配位置（非拆装工艺）",
        "tag": "看组成"
      },
      {
        "file": "lesson-dimension.json",
        "title": "课件五 · 明细栏与规格识读",
        "goal": "标题栏/明细栏/材料/标准与规格待核",
        "tag": "读图纸"
      }
    ]
  },
  "lesson:lesson-parts.json": {
    "schemaVersion": "1.0",
    "caseId": "butterfly-zpt20",
    "goal": "认识蝶阀的零件组成：把图纸序号对应到三维模型",
    "reviewStatus": "approved",
    "aiGenerated": {
      "generator": "豆包（Doubao）机械制图备课助手",
      "generatedAt": "2026-11-24",
      "promptRef": "data/ai-generation-log.md#提示词",
      "reviewNote": "豆包先输出 draft，由参赛成员在网页备课流程中做软件内手写规则校验与完整预览核对（序号、名称、材料与路径）后改为 approved。2026-11-25 按 Codex 审核修订：把阀杆“传递运动、带动阀门转动”、齿轮“是传动核心”等肯定传动措辞改为只观察零件位置与相邻关系；第二步由单独显示阀杆改为高亮阀杆，避免隐藏其他零件导致第三步齿轮不可见。approved 仅代表软件内审核状态，不等同真实教师审核，截至 2026-11-25 尚未取得教师反馈。"
    },
    "steps": [
      {
        "id": "s1",
        "text": "在右下明细栏找到 1 号“阀体”，观察模型中高亮的箱体零件，它是容纳阀门和其他零件的主体。",
        "sourceIds": [
          "drawing-bom-01",
          "model-part-01"
        ],
        "action": {
          "type": "highlight",
          "partId": "part_01"
        }
      },
      {
        "id": "s2",
        "text": "再看 3 号“阀杆”。高亮阀杆（其余零件保持可见），观察这根轴类零件的位置与走向；它的运动传递关系需结合剖视图核对，此处只观察位置。",
        "sourceIds": [
          "drawing-bom-03",
          "model-part-03"
        ],
        "action": {
          "type": "highlight",
          "partId": "part_03"
        }
      },
      {
        "id": "s3",
        "text": "定位 10 号“齿轮”，观察它与相邻 13 号齿杆（模型中名为齿条）的相对啮合位置；啮合精度未做测量，不下结论。",
        "sourceIds": [
          "drawing-bom-10",
          "drawing-bom-13",
          "model-part-10",
          "model-part-13"
        ],
        "action": {
          "type": "highlight",
          "partId": "part_10"
        }
      }
    ],
    "quiz": [
      {
        "id": "q1",
        "question": "图纸明细栏中“阀体”的序号是？",
        "options": [
          "1",
          "3",
          "10"
        ],
        "answerIndex": 0,
        "sourceIds": [
          "drawing-bom-01"
        ],
        "explanation": "明细栏第 1 行为阀体，材料 HT200，对应模型路径 55/309。"
      },
      {
        "id": "q2",
        "question": "模型树里的“齿条”对应图纸明细栏中的哪个零件？",
        "options": [
          "13 号齿杆",
          "3 号阀杆",
          "10 号齿轮"
        ],
        "answerIndex": 0,
        "sourceIds": [
          "drawing-bom-13",
          "model-part-13"
        ],
        "explanation": "模型名“齿条”与图纸“齿杆”是同一零件的别名，参数 m=1.5、z=10。"
      }
    ],
    "uncertainties": [
      "6 号螺钉图纸标 M5×55、模型名为 M5×50；8 号键图纸标 4×5×13、模型名为 3.0×5.0×13，本课件不据此下尺寸结论。",
      "阀杆与齿轮、阀门的传动关系未做运动核对，课件只观察相对位置，不下传动结论。"
    ]
  },
  "lesson:lesson-assembly.json": {
    "schemaVersion": "1.0",
    "caseId": "butterfly-zpt20",
    "goal": "识别蝶阀的装配关系与主要零件的相对位置",
    "reviewStatus": "approved",
    "aiGenerated": {
      "generator": "豆包（Doubao）机械制图备课助手",
      "generatedAt": "2026-11-24",
      "promptRef": "data/ai-generation-log.md#提示词",
      "reviewNote": "豆包 draft 经参赛成员软件内审核。2026-11-25 按 Codex 审核修订：第二步由单独显示齿轮改为高亮齿轮，使相邻齿杆在画面中仍可见；把“齿杆带动齿轮、齿轮带动阀门”的肯定传动结论改为只观察相对装配位置，传动先后需结合剖视图与装配关系人工核对；goal 去掉“传动路线”。sourceIds 仅证明引用合法，不代表讲解已被证实。approved 仅代表软件内审核状态，不等同真实教师审核，截至 2026-11-25 尚未取得教师反馈。"
    },
    "steps": [
      {
        "id": "s1",
        "text": "切到等轴测视角，从整体观察阀体、阀盖合围成的内腔，以及从一侧伸出的轴类零件，建立整体印象。",
        "sourceIds": [
          "drawing-view-bb",
          "model-viewer-offline"
        ],
        "action": {
          "type": "view",
          "view": "Isometric"
        }
      },
      {
        "id": "s2",
        "text": "高亮 10 号齿轮（其余零件保持可见），观察它在阀体上部的安装位置，以及与相邻 13 号齿杆的相对啮合位置；啮合精度未做几何测量，不下精度结论。",
        "sourceIds": [
          "drawing-bom-10",
          "model-part-10",
          "drawing-bom-13"
        ],
        "action": {
          "type": "highlight",
          "partId": "part_10"
        }
      },
      {
        "id": "s3",
        "text": "高亮 3 号阀杆，观察阀杆、齿轮、齿杆与 2 号阀门之间的相对装配位置；它们的传动先后关系需结合剖视图与装配关系人工核对，此处只观察位置，不下传动结论。",
        "sourceIds": [
          "drawing-bom-03",
          "drawing-bom-02",
          "drawing-bom-13",
          "model-part-03"
        ],
        "action": {
          "type": "highlight",
          "partId": "part_03"
        }
      }
    ],
    "quiz": [
      {
        "id": "q1",
        "question": "按图纸明细栏，10 号齿轮的参数是？",
        "options": [
          "m=1.5，z=16",
          "m=1.5，z=10",
          "m=2，z=16"
        ],
        "answerIndex": 0,
        "sourceIds": [
          "drawing-bom-10"
        ],
        "explanation": "明细栏备注齿轮 m=1.5、z=16；z=10 是 13 号齿杆的参数。"
      },
      {
        "id": "q2",
        "question": "按图纸标注，紧固 7 号盖板的是哪一组紧固件、共几件？",
        "options": [
          "6 号螺钉 M5×55，共 3 件",
          "12 号螺钉 M5×10，共 1 件",
          "4 号铆钉 4×12，共 2 件"
        ],
        "answerIndex": 0,
        "sourceIds": [
          "drawing-bom-06",
          "drawing-bom-07"
        ],
        "explanation": "明细栏第 6 行为螺钉 M5×55、数量 3，用于盖板；其模型名称写作 M5×50，长度差异仍待核对。"
      }
    ],
    "uncertainties": [
      "6 号、8 号存在图纸文字与模型名称的规格差异，装配讲解只讲位置与组成，不引用未核实的配合或尺寸。",
      "齿轮与齿杆的啮合精度、以及阀杆—齿轮—阀门的传动先后均未做几何测量或运动核对，本课件只观察相对位置，不给出传动结论。"
    ]
  },
  "lesson:lesson-section.json": {
    "schemaVersion": "1.0",
    "caseId": "butterfly-zpt20",
    "goal": "借助空间剖切（示意）观察蝶阀内部结构",
    "reviewStatus": "approved",
    "aiGenerated": {
      "generator": "豆包（Doubao）机械制图备课助手",
      "generatedAt": "2026-11-24",
      "promptRef": "data/ai-generation-log.md#提示词",
      "reviewNote": "参赛成员软件内审核重点：全文把网页裁切明确称为“空间剖切示意”，未称作已校准的 A—A 剖视，避免夸大；动作仅使用白名单指令。approved 仅代表软件内审核状态，不等同真实教师审核，截至 2026-11-24 尚未取得教师反馈。"
    },
    "steps": [
      {
        "id": "s1",
        "text": "高亮 1 号阀体，先从外部认识壳体的包络形状，理解为什么需要剖切才能看清内部。",
        "sourceIds": [
          "drawing-bom-01",
          "model-part-01"
        ],
        "action": {
          "type": "highlight",
          "partId": "part_01"
        }
      },
      {
        "id": "s2",
        "text": "恢复全部显示后，点击模型区的“空间剖切（示意）”按钮观察内腔与阀杆、阀门的位置；该切面未与图纸校准。",
        "sourceIds": [
          "model-section-demo",
          "drawing-view-aa"
        ],
        "action": {
          "type": "showAll"
        }
      },
      {
        "id": "s3",
        "text": "复位回到等轴测整体视图，并对照图纸 A—A 剖视图：网页切面只用于观察，不能替代图纸上经过投影规范的剖视图。",
        "sourceIds": [
          "drawing-view-aa",
          "model-section-demo"
        ],
        "action": {
          "type": "view",
          "view": "Isometric"
        }
      }
    ],
    "quiz": [
      {
        "id": "q1",
        "question": "关于网页里的“空间剖切”，哪种说法是正确的？",
        "options": [
          "它是未与图纸校准的示意，不能等同于 A—A 剖视图",
          "它就是图纸上标准的 A—A 剖视图",
          "可以直接用它读出零件的精确尺寸"
        ],
        "answerIndex": 0,
        "sourceIds": [
          "model-section-demo",
          "drawing-view-aa"
        ],
        "explanation": "查看器切面可实际切开模型便于观察，但方向位置未经校准，也未做精度验证，只能作为示意。"
      }
    ],
    "uncertainties": [
      "空间剖切的 x2 位置仅为测试值，未对齐 A—A 或 B—B；测量功能未通过精度验证，本课件不提供尺寸读数。"
    ]
  },
  "lesson:lesson-disasm.json": {
    "schemaVersion": "1.0",
    "caseId": "butterfly-zpt20",
    "goal": "通过爆炸视图观察蝶阀的零件组成与装配位置（非拆装工艺、非运动仿真）",
    "reviewStatus": "approved",
    "aiGenerated": {
      "generator": "豆包（Doubao）机械制图备课助手",
      "generatedAt": "2026-11-24",
      "promptRef": "data/ai-generation-log.md#批次4-拆装顺序提示词",
      "reviewNote": "豆包先输出 reviewStatus=draft 原始 JSON（原样留存于 data/lessons/drafts/lesson-disasm.draft.json，未随本次修订改写）。2026-11-25 按 Codex 审核修订并改名为“爆炸视图与零件组成观察”：删除仅凭明细栏数量推导的“先松螺钉、取下盖板、先解除螺母约束”等拆装先后与力矩指导；各步改用高亮保持零件可见，只观察组成与相对位置；爆炸幅度 20 明确为 0–35 范围内的界面刻度参数，不写成 20% 实际位移；阀杆“穿过并带动”改为观察相对位置。由参赛成员在网页备课流程完成软件内手写规则校验与完整预览后改为 approved。approved 仅代表软件内审核状态，不等同真实教师审核，截至 2026-11-25 尚未取得教师反馈。"
    },
    "steps": [
      {
        "id": "s1",
        "text": "在等轴测视图下观察完整蝶阀装配体，建立整体印象，随后展开观察各部分组成。",
        "sourceIds": [
          "drawing-title",
          "model-viewer-offline"
        ],
        "action": {
          "type": "view",
          "view": "Isometric"
        }
      },
      {
        "id": "s2",
        "text": "把爆炸展开幅度调到界面刻度约 20（0–35 范围内的界面参数，并非实际位移百分比），观察各零件沿装配方向分离后的相对位置，理解它们如何组合在一起。",
        "sourceIds": [
          "model-viewer-offline",
          "drawing-view-bb"
        ],
        "action": {
          "type": "explode",
          "amount": 20
        }
      },
      {
        "id": "s3",
        "text": "高亮 6 号螺钉（其余零件保持可见），可见端部由 3 件同序号 M5 开槽盘头螺钉紧固，注意这 3 件是同一序号的多个实例。",
        "sourceIds": [
          "drawing-bom-06",
          "model-part-06",
          "drawing-bom-07"
        ],
        "action": {
          "type": "highlight",
          "partId": "part_06"
        }
      },
      {
        "id": "s4",
        "text": "高亮 7 号盖板，观察它在端部的装配位置，盖板材料为 Q235 A。",
        "sourceIds": [
          "drawing-bom-07",
          "model-part-07"
        ],
        "action": {
          "type": "highlight",
          "partId": "part_07"
        }
      },
      {
        "id": "s5",
        "text": "高亮 9 号六角螺母，观察传动端这 1 件 M10 螺母的装配位置。",
        "sourceIds": [
          "drawing-bom-09",
          "model-part-09"
        ],
        "action": {
          "type": "highlight",
          "partId": "part_09"
        }
      },
      {
        "id": "s6",
        "text": "高亮 3 号阀杆，观察阀杆与阀门、齿轮的相对装配位置；它们的传动关系需结合剖视图人工核对，此处只观察位置。",
        "sourceIds": [
          "drawing-bom-03",
          "model-part-03",
          "drawing-bom-10"
        ],
        "action": {
          "type": "highlight",
          "partId": "part_03"
        }
      },
      {
        "id": "s7",
        "text": "观察结束后复位爆炸并恢复全部零件显示，回到完整装配状态。",
        "sourceIds": [
          "model-viewer-offline"
        ],
        "action": {
          "type": "reset"
        }
      }
    ],
    "quiz": [
      {
        "id": "q1",
        "question": "端部盖板主要由哪种紧固件、共几件固定？",
        "options": [
          "3 件 M5 开槽盘头螺钉",
          "1 件 M10 六角螺母",
          "2 件铆钉"
        ],
        "answerIndex": 0,
        "sourceIds": [
          "drawing-bom-06",
          "drawing-bom-07"
        ],
        "explanation": "明细栏第 6 行螺钉共 3 件、第 7 行为盖板，盖板由这 3 件螺钉紧固。"
      },
      {
        "id": "q2",
        "question": "课件中的爆炸展开主要用于什么？",
        "options": [
          "观察零件的装配位置与组成",
          "模拟阀门真实运转",
          "测量零件精确尺寸"
        ],
        "answerIndex": 0,
        "sourceIds": [
          "model-viewer-offline"
        ],
        "explanation": "爆炸仅在 0–35 界面刻度内展示装配位置，不是运动仿真，也不用于精确测量或指导拆装工艺。"
      }
    ],
    "uncertainties": [
      "爆炸视图仅用于观察零件组成与装配位置，不代表真实运动仿真，也不提供拆装先后或力矩等工艺指导。",
      "6 号螺钉图纸标 M5×55、模型名为 M5×50，本课件不据此下尺寸结论。",
      "阀杆与阀门、齿轮的传动关系未做运动核对，只观察相对位置。"
    ]
  },
  "lesson:lesson-dimension.json": {
    "schemaVersion": "1.0",
    "caseId": "butterfly-zpt20",
    "goal": "学会读蝶阀装配图标题栏与明细栏，识读材料、标准代号与规格待核项",
    "reviewStatus": "approved",
    "aiGenerated": {
      "generator": "豆包（Doubao）机械制图备课助手",
      "generatedAt": "2026-11-24",
      "promptRef": "data/ai-generation-log.md#批次5-明细栏识读提示词",
      "reviewNote": "豆包先输出 reviewStatus=draft 原始 JSON（原样留存于 data/lessons/drafts/lesson-dimension.draft.json，未随本次修订改写）。2026-11-25 按 Codex 审核修订：第三步单独显示铆钉后，第四步改为恢复全部显示，避免隐藏状态延续导致后续螺钉、键、垫片不可见；每步要求观察的零件都在对应画面可见。由参赛成员在网页备课流程完成软件内手写规则校验与完整预览后改为 approved。approved 仅代表软件内审核状态，不等同真实教师审核，截至 2026-11-25 尚未取得教师反馈。"
    },
    "steps": [
      {
        "id": "s1",
        "text": "从标题栏读起：本图为蝶阀 ZPT20 装配图，标题栏署名合肥工业大学，全图共一张。",
        "sourceIds": [
          "drawing-title",
          "drawing-bom-01",
          "model-part-01"
        ],
        "action": {
          "type": "highlight",
          "partId": "part_01"
        }
      },
      {
        "id": "s2",
        "text": "明细栏按序号逐行阅读，每行给出序号、名称、数量、材料与标准；1 号阀体数量 1、材料 HT200。",
        "sourceIds": [
          "drawing-bom-01",
          "model-part-01"
        ],
        "action": {
          "type": "highlight",
          "partId": "part_01"
        }
      },
      {
        "id": "s3",
        "text": "识读标准件：单独显示 4 号铆钉 4×12 共 2 件、材料 ML20、代号 GB/T 868—1986，同一序号对应模型中两个实例。",
        "sourceIds": [
          "drawing-bom-04",
          "model-part-04"
        ],
        "action": {
          "type": "isolate",
          "partId": "part_04"
        }
      },
      {
        "id": "s4",
        "text": "恢复全部零件显示后对照规格待核项：6 号螺钉图纸写 M5×55、模型名写 M5×50，在未测量前只记录差异、不判定谁对谁错。",
        "sourceIds": [
          "drawing-bom-06",
          "model-part-06",
          "model-viewer-offline"
        ],
        "action": {
          "type": "showAll"
        }
      },
      {
        "id": "s5",
        "text": "8 号键同样存在图纸 4×5×13 与模型 3.0×5.0×13 的名称差异，按待核对处理，不在讲解中给肯定尺寸。",
        "sourceIds": [
          "drawing-bom-08",
          "model-part-08"
        ],
        "action": {
          "type": "highlight",
          "partId": "part_08"
        }
      },
      {
        "id": "s6",
        "text": "再识读材料标注：5 号垫片材料为工业用纸，3 号阀杆、10 号齿轮等钢制零件材料为 45 钢。",
        "sourceIds": [
          "drawing-bom-05",
          "model-part-05",
          "drawing-bom-03"
        ],
        "action": {
          "type": "highlight",
          "partId": "part_05"
        }
      },
      {
        "id": "s7",
        "text": "识读完成后恢复全部零件显示，便于对照图纸与模型整体复核。",
        "sourceIds": [
          "model-viewer-offline"
        ],
        "action": {
          "type": "showAll"
        }
      }
    ],
    "quiz": [
      {
        "id": "q1",
        "question": "明细栏第 4 项零件的名称和数量是？",
        "options": [
          "铆钉 4×12，共 2 件",
          "销钉，共 1 件",
          "螺钉 M5，共 3 件"
        ],
        "answerIndex": 0,
        "sourceIds": [
          "drawing-bom-04"
        ],
        "explanation": "明细栏第 4 行为铆钉 4×12、数量 2，模型中确有两个同名实例。"
      },
      {
        "id": "q2",
        "question": "对于 6 号螺钉图纸与模型的规格差异，规范的处理方式是？",
        "options": [
          "记录为待核对，暂不下结论",
          "直接判定模型错误",
          "按模型名称修改图纸"
        ],
        "answerIndex": 0,
        "sourceIds": [
          "drawing-bom-06",
          "model-part-06"
        ],
        "explanation": "未做几何测量前不能断言模型错误，应保留差异并标注待核。"
      },
      {
        "id": "q3",
        "question": "HT200 是下列哪个零件的材料？",
        "options": [
          "1 号阀体",
          "2 号阀门",
          "5 号垫片"
        ],
        "answerIndex": 0,
        "sourceIds": [
          "drawing-bom-01"
        ],
        "explanation": "明细栏第 1 行阀体材料为 HT200；阀门为 Q235 A、垫片为工业用纸。"
      }
    ],
    "uncertainties": [
      "6 号螺钉 M5×55 与模型 M5×50、8 号键 4×5×13 与模型 3.0×5.0×13 的规格差异均保留待核，不下肯定结论。",
      "4 号铆钉在模型中为英文标准件名、状态为候选对应，仍需人工复核。"
    ]
  }
};
