// AIHubMix 模型清單與請求 Schema（來源：https://aihubmix.com 公開模型目錄與 /call/schema；擷取時間：2026-12-31T08:39:11.688Z）
window.AIHUBMIX_MODELS_DATA = {
  "generatedAt": "2026-12-31T08:39:11.688Z",
  "source": "https://aihubmix.com /api/v1/models + /call/schema/models/{id}/endpoints",
  "imageModels": [
    {
      "id": "gemini-nano-banana-3",
      "name": "Gemini Nano Banana 3",
      "description": "Gemini Nano Banana 3 (gemini-nano-banana-3) is Google’s latest model for image generation and conversational editing. It features native alpha transparency support, layer separation, object segmentation, search-grounded generation, and configurable thinking modes. It supports 1K, 2K, 4K, and 8K resolutions.",
      "inputModalities": [
        "text",
        "image",
        "video",
        "pdf"
      ],
      "pricingLines": [
        {
          "billable": "cached_tokens",
          "unit": "million_tokens",
          "cost_usd": 0.15
        },
        {
          "billable": "completion_tokens",
          "unit": "million_tokens",
          "cost_usd": 7.5
        },
        {
          "billable": "input_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 1.5
        },
        {
          "billable": "output_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 30
        },
        {
          "billable": "prompt_tokens",
          "unit": "million_tokens",
          "cost_usd": 1.5
        },
        {
          "billable": "web_search_requests",
          "unit": "request",
          "cost_usd": 0.014
        }
      ],
      "schema": {
        "additionalProperties": false,
        "properties": {
          "aspect_ratio": {
            "anyOf": [
              {
                "enum": [
                  "1:1",
                  "3:2",
                  "2:3",
                  "3:4",
                  "4:3",
                  "4:5",
                  "5:4",
                  "1:4",
                  "4:1",
                  "1:8",
                  "8:1",
                  "9:16",
                  "16:9",
                  "21:9"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": null,
            "description": "Aspect ratio, or auto when supported by the model. Mutually exclusive with size.",
            "x-evidence": "strong"
          },
          "async": {
            "default": false,
            "type": "boolean"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {},
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": 1,
            "description": "Number of images to generate.",
            "minimum": 1,
            "type": [
              "integer",
              "null"
            ],
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "resolution": {
            "anyOf": [
              {
                "enum": [
                  "1K",
                  "2K",
                  "4K",
                  "8K"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              }
            ],
            "description": "Output image resolution tier. May be used with aspect_ratio; not exposed with exact size on the same implement.",
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "doubao-seedream-5-5",
      "name": "Doubao Seedream 5.5",
      "description": "Seedream 5.5 is ByteDance’s image generation and editing model for product visuals, advertising, and design assets. It supports precise multi-turn editing and native RGBA output for transparent assets, with improved preservation of unedited regions, more natural lighting and textures, and clearer Chinese and English text, including dense small text.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "image_generation",
          "unit": "image",
          "cost_usd": 0.01912
        },
        {
          "billable": "image_generation",
          "unit": "image",
          "cost_usd": 0.03383
        },
        {
          "billable": "image_input",
          "unit": "image",
          "cost_usd": 0.00735
        }
      ],
      "schema": {
        "additionalProperties": false,
        "properties": {
          "async": {
            "default": false,
            "type": "boolean"
          },
          "background": {
            "description": "Background transparency. transparent = RGBA output (png only; jpeg + transparent is rejected upstream), opaque = RGB output, auto = model decides. Allowed values depend on the model.",
            "enum": [
              "auto",
              "transparent",
              "opaque",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "optimize_prompt_options": {
                "additionalProperties": false,
                "description": "Prompt-optimization config; sub-property mode (string, default standard, enum standard/fast; fast unsupported on 5.0lite/4.5)",
                "properties": {
                  "mode": {
                    "default": "standard",
                    "enum": [
                      "standard"
                    ],
                    "type": "string"
                  }
                },
                "type": "object",
                "x-doc": "https://www.volcengine.com/docs/82379/1541523",
                "x-providers": {
                  "generate": {
                    "to": [
                      "optimize_prompt_options"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "sequential_image_generation": {
                "description": "Image-group switch. auto = model decides grouping/count; disabled = single image only. seedream 5.0lite/4.5/4.0 only",
                "enum": [
                  "auto",
                  "disabled"
                ],
                "type": "string",
                "x-doc": "https://www.volcengine.com/docs/82379/1541523",
                "x-providers": {
                  "generate": {
                    "to": [
                      "sequential_image_generation"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "sequential_image_generation_options": {
                "description": "Image-group config (effective when sequential=auto); sub-property max_images (int, default 15, range [1,15]; reference + generated images <= 15)",
                "type": "object",
                "x-doc": "https://www.volcengine.com/docs/82379/1541523",
                "x-providers": {
                  "generate": {
                    "to": [
                      "sequential_image_generation_options"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "stream": {
                "default": false,
                "description": "Streaming output; true returns each image as soon as it is ready. 5.0lite/4.5/4.0 only",
                "type": "boolean",
                "x-doc": "https://www.volcengine.com/docs/82379/1541523",
                "x-providers": {
                  "generate": {
                    "to": [
                      "stream"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "tools": {
                "description": "Model tool invocation; sub-property type (enum web_search). doubao-seedream-5.0-lite only",
                "type": "array",
                "x-doc": "https://www.volcengine.com/docs/82379/1541523",
                "x-providers": {
                  "generate": {
                    "to": [
                      "tools"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "watermark": {
                "default": true,
                "description": "Bottom-right 'AI generated' watermark; false to omit",
                "type": "boolean",
                "x-doc": "https://www.volcengine.com/docs/82379/1541523",
                "x-providers": {
                  "generate": {
                    "to": [
                      "watermark"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              }
            },
            "type": "object",
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "maxItems": 10,
            "type": "array",
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": 1,
            "description": "Number of images to generate.",
            "maximum": 1,
            "minimum": 1,
            "type": "integer",
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "output_format": {
            "description": "Output image format.",
            "enum": [
              "png",
              "jpeg"
            ],
            "type": "string",
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "response_format": {
            "default": "url",
            "description": "Preferred response format. url=download proxy via content_url; b64_json=inline for small images.",
            "enum": [
              "url",
              "b64_json"
            ],
            "type": "string",
            "x-evidence": "strong"
          },
          "size": {
            "anyOf": [
              {
                "enum": [
                  "1K",
                  "1.5K",
                  "2K"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              },
              {
                "pattern": "^[1-9][0-9]*x[1-9][0-9]*$",
                "type": "string",
                "x-sizing": {
                  "constraints": {
                    "aspectRatio": {
                      "maximum": "16:1",
                      "minimum": "1:16"
                    },
                    "pixels": {
                      "maximum": 4624220,
                      "minimum": 921600
                    }
                  },
                  "kind": "dimensions",
                  "mode": "custom"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "2048x2048",
            "description": "Image size in {width}x{height} format, or a resolution tier (e.g. 2K) kept for compatibility. Mutually exclusive with aspect_ratio (the vendor edge picks one at runtime).",
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model"
        ],
        "type": "object"
      }
    },
    {
      "id": "gpt-image-2.6-flare",
      "name": "GPT Image 2.6 Flare",
      "description": "GPT-Image-2.6 Flare is OpenAI’s image generation and editing model for posters, product imagery, and rapid creative iteration. The Images 2.6 family delivers 50% faster image generation, with Flare producing images in as little as six seconds at low quality and improving layout quality for professional visuals. It supports GIF creation, SVG exports, markup-guided editing, and a complexity parameter for controlling scene planning.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "cached_tokens",
          "unit": "million_tokens",
          "cost_usd": 1.25
        },
        {
          "billable": "completion_tokens",
          "unit": "million_tokens",
          "cost_usd": 10
        },
        {
          "billable": "input_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 8
        },
        {
          "billable": "output_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 30
        },
        {
          "billable": "prompt_tokens",
          "unit": "million_tokens",
          "cost_usd": 5
        },
        {
          "billable": "web_search_requests",
          "unit": "request",
          "cost_usd": 0.025
        }
      ],
      "schema": {
        "additionalProperties": false,
        "allOf": [
          {
            "if": {
              "required": [
                "mask"
              ]
            },
            "then": {
              "anyOf": [
                {
                  "required": [
                    "image"
                  ]
                },
                {
                  "properties": {
                    "images": {
                      "minItems": 1,
                      "type": "array"
                    }
                  },
                  "required": [
                    "images"
                  ]
                }
              ]
            }
          },
          {
            "if": {
              "properties": {
                "extra": {
                  "properties": {
                    "background": {
                      "const": "transparent"
                    }
                  },
                  "required": [
                    "background"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "extra"
              ]
            },
            "then": {
              "properties": {
                "output_format": {
                  "anyOf": [
                    {
                      "const": "png"
                    },
                    {
                      "const": "webp"
                    },
                    {
                      "const": null
                    }
                  ]
                }
              }
            }
          },
          {
            "if": {
              "properties": {
                "extra": {
                  "properties": {
                    "output_compression": {
                      "type": "integer"
                    }
                  },
                  "required": [
                    "output_compression"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "extra"
              ]
            },
            "then": {
              "properties": {
                "output_format": {
                  "anyOf": [
                    {
                      "const": "jpeg"
                    },
                    {
                      "const": "webp"
                    }
                  ]
                }
              },
              "required": [
                "output_format"
              ]
            }
          },
          {
            "if": {
              "anyOf": [
                {
                  "required": [
                    "image"
                  ]
                },
                {
                  "properties": {
                    "images": {
                      "minItems": 1,
                      "type": "array"
                    }
                  },
                  "required": [
                    "images"
                  ]
                }
              ]
            },
            "then": {
              "properties": {
                "extra": {
                  "properties": {
                    "moderation": {
                      "type": "null"
                    }
                  }
                }
              }
            }
          },
          {
            "if": {
              "properties": {
                "output_format": {
                  "const": "gif"
                }
              },
              "required": [
                "output_format"
              ]
            },
            "then": {
              "not": {
                "required": [
                  "mask"
                ]
              }
            }
          },
          {
            "if": {
              "not": {
                "properties": {
                  "output_format": {
                    "const": "gif"
                  }
                },
                "required": [
                  "output_format"
                ]
              }
            },
            "then": {
              "properties": {
                "frame_count": {
                  "type": "null"
                },
                "frame_duration_ms": {
                  "type": "null"
                }
              }
            }
          },
          {
            "if": {
              "not": {
                "properties": {
                  "output_format": {
                    "const": "gif"
                  }
                },
                "required": [
                  "output_format"
                ]
              }
            },
            "then": {
              "properties": {
                "size": {
                  "anyOf": [
                    {
                      "const": "auto",
                      "type": "string",
                      "x-sizing": {
                        "kind": "dimensions",
                        "mode": "auto"
                      }
                    },
                    {
                      "pattern": "^[1-9][0-9]*x[1-9][0-9]*$",
                      "type": "string",
                      "x-sizing": {
                        "constraints": {
                          "aspectRatio": {
                            "maximum": "3:1",
                            "minimum": "1:3"
                          },
                          "height": {
                            "maximum": 3840,
                            "multipleOf": 16
                          },
                          "pixels": {
                            "maximum": 8294400,
                            "minimum": 655360
                          },
                          "width": {
                            "maximum": 3840,
                            "multipleOf": 16
                          }
                        },
                        "kind": "dimensions",
                        "mode": "custom"
                      }
                    },
                    {
                      "type": "null"
                    }
                  ]
                }
              }
            }
          },
          {
            "if": {
              "required": [
                "markup"
              ]
            },
            "then": {
              "allOf": [
                {
                  "anyOf": [
                    {
                      "required": [
                        "image"
                      ]
                    },
                    {
                      "properties": {
                        "images": {
                          "minItems": 1,
                          "type": "array"
                        }
                      },
                      "required": [
                        "images"
                      ]
                    }
                  ]
                },
                {
                  "not": {
                    "required": [
                      "mask"
                    ]
                  }
                }
              ]
            }
          }
        ],
        "properties": {
          "async": {
            "default": false,
            "type": "boolean"
          },
          "complexity": {
            "description": "Planning effort spent before rendering, independent of quality. Allowed values depend on the model.",
            "enum": [
              "low",
              "medium",
              "high",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "background": {
                "default": "auto",
                "description": "Transparent backgrounds require PNG or WebP. An omitted or null output_format uses the default PNG format.",
                "enum": [
                  "auto",
                  "opaque",
                  "transparent",
                  null
                ],
                "type": [
                  "string",
                  "null"
                ],
                "x-doc": "https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/dall-e#transparency",
                "x-providers": {
                  "edit": {
                    "to": [
                      "background"
                    ]
                  },
                  "generate": {
                    "to": [
                      "background"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "moderation": {
                "default": "auto",
                "description": "Generation only in this template. Non-null values are disabled for edits pending verification of the multipart edit contract.",
                "enum": [
                  "auto",
                  "low",
                  null
                ],
                "type": [
                  "string",
                  "null"
                ],
                "x-doc": "https://developers.openai.com/api/reference/resources/images/methods/generate",
                "x-providers": {
                  "edit": {
                    "to": [
                      "moderation"
                    ]
                  },
                  "generate": {
                    "to": [
                      "moderation"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "output_compression": {
                "default": 100,
                "description": "Compression percentage. An explicit integer requires output_format=jpeg or webp; null is treated as unspecified.",
                "maximum": 100,
                "minimum": 0,
                "type": [
                  "integer",
                  "null"
                ],
                "x-doc": "https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/dall-e#compression",
                "x-providers": {
                  "edit": {
                    "to": [
                      "output_compression"
                    ]
                  },
                  "generate": {
                    "to": [
                      "output_compression"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "quality": {
                "default": "auto",
                "description": "Deprecated: use top-level quality. Kept for compatibility; ignored when top-level quality is set.",
                "enum": [
                  "low",
                  "medium",
                  "high",
                  "xhigh",
                  "max",
                  "auto",
                  null
                ],
                "type": [
                  "string",
                  "null"
                ],
                "x-doc": "https://developers.openai.com/api/reference/resources/images/methods/generate",
                "x-providers": {
                  "edit": {
                    "to": [
                      "quality"
                    ]
                  },
                  "generate": {
                    "to": [
                      "quality"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "user": {
                "description": "Unique end-user identifier, helps OpenAI monitor abuse",
                "type": "string",
                "x-doc": "https://developers.openai.com/api/reference/resources/images/methods/generate",
                "x-providers": {
                  "edit": {
                    "to": [
                      "user"
                    ]
                  },
                  "generate": {
                    "to": [
                      "user"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "frame_count": {
            "description": "Number of animation frames; only valid when output_format is gif.",
            "maximum": 16,
            "minimum": 2,
            "type": [
              "integer",
              "null"
            ],
            "x-evidence": "strong"
          },
          "frame_duration_ms": {
            "description": "Delay per animation frame in milliseconds; only valid when output_format is gif.",
            "maximum": 2000,
            "minimum": 20,
            "type": [
              "integer",
              "null"
            ],
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "maxItems": 16,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "markup": {
            "description": "Annotation layer for markup-guided edits: a transparent PNG with the same dimensions as the first input image (URL or base64). Applies to the first input image; cannot be combined with mask.",
            "minLength": 1,
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "type": "string",
            "x-capability": "supports_edit",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "mask": {
            "description": "Edit mask indicating the region to modify (used with image for /v1/images/edits).",
            "minLength": 1,
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "type": "string",
            "x-capability": "supports_edit",
            "x-evidence": "weak",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": 1,
            "description": "Number of images to generate.",
            "maximum": 10,
            "minimum": 1,
            "type": [
              "integer",
              "null"
            ],
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "output_format": {
            "anyOf": [
              {
                "const": "png"
              },
              {
                "const": "jpeg"
              },
              {
                "const": "webp"
              },
              {
                "const": "gif"
              },
              {
                "const": "svg"
              },
              {
                "const": null
              }
            ],
            "default": "png",
            "description": "Output image format.",
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "maxLength": 32000,
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "quality": {
            "description": "Output quality tier. Allowed values depend on the model.",
            "enum": [
              "low",
              "medium",
              "high",
              "xhigh",
              "max",
              "auto",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-capability": "supports_quality",
            "x-evidence": "strong"
          },
          "size": {
            "anyOf": [
              {
                "const": "auto",
                "type": "string",
                "x-sizing": {
                  "kind": "dimensions",
                  "mode": "auto"
                }
              },
              {
                "pattern": "^[1-9][0-9]*x[1-9][0-9]*$",
                "type": "string",
                "x-sizing": {
                  "constraints": {
                    "aspectRatio": {
                      "maximum": "3:1",
                      "minimum": "1:3"
                    },
                    "height": {
                      "maximum": 3840,
                      "multipleOf": 16
                    },
                    "pixels": {
                      "maximum": 8294400
                    },
                    "width": {
                      "maximum": 3840,
                      "multipleOf": 16
                    }
                  },
                  "kind": "dimensions",
                  "mode": "custom"
                }
              },
              {
                "type": "null"
              }
            ],
            "description": "Image size in {width}x{height} format, or auto for model-selected size. Mutually exclusive with aspect_ratio (the vendor edge picks one at runtime).",
            "x-evidence": "strong"
          },
          "svg": {
            "additionalProperties": false,
            "properties": {
              "model": {
                "minLength": 1,
                "type": "string"
              },
              "reasoning": {
                "additionalProperties": false,
                "properties": {
                  "effort": {
                    "type": "string"
                  }
                },
                "type": "object"
              }
            },
            "type": "object"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model"
        ],
        "type": "object"
      }
    },
    {
      "id": "gpt-image-2.6-sunburst",
      "name": "GPT Image 2.6 Sunburst",
      "description": "GPT-Image-2.6 Sunburst is OpenAI’s image generation and editing model for visual work requiring detail, precision, and consistency across edits. The Images 2.6 family delivers 50% faster image generation, while Sunburst offers higher-quality generation and greater consistency at medium or high quality settings. It supports GIF creation, SVG exports, markup-guided editing, and a complexity parameter for controlling scene planning.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "cached_tokens",
          "unit": "million_tokens",
          "cost_usd": 1.25
        },
        {
          "billable": "completion_tokens",
          "unit": "million_tokens",
          "cost_usd": 10
        },
        {
          "billable": "input_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 8
        },
        {
          "billable": "output_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 30
        },
        {
          "billable": "prompt_tokens",
          "unit": "million_tokens",
          "cost_usd": 5
        },
        {
          "billable": "web_search_requests",
          "unit": "request",
          "cost_usd": 0.025
        }
      ],
      "schema": {
        "additionalProperties": false,
        "allOf": [
          {
            "if": {
              "required": [
                "mask"
              ]
            },
            "then": {
              "anyOf": [
                {
                  "required": [
                    "image"
                  ]
                },
                {
                  "properties": {
                    "images": {
                      "minItems": 1,
                      "type": "array"
                    }
                  },
                  "required": [
                    "images"
                  ]
                }
              ]
            }
          },
          {
            "if": {
              "properties": {
                "extra": {
                  "properties": {
                    "background": {
                      "const": "transparent"
                    }
                  },
                  "required": [
                    "background"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "extra"
              ]
            },
            "then": {
              "properties": {
                "output_format": {
                  "anyOf": [
                    {
                      "const": "png"
                    },
                    {
                      "const": "webp"
                    },
                    {
                      "const": null
                    }
                  ]
                }
              }
            }
          },
          {
            "if": {
              "properties": {
                "extra": {
                  "properties": {
                    "output_compression": {
                      "type": "integer"
                    }
                  },
                  "required": [
                    "output_compression"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "extra"
              ]
            },
            "then": {
              "properties": {
                "output_format": {
                  "anyOf": [
                    {
                      "const": "jpeg"
                    },
                    {
                      "const": "webp"
                    }
                  ]
                }
              },
              "required": [
                "output_format"
              ]
            }
          },
          {
            "if": {
              "anyOf": [
                {
                  "required": [
                    "image"
                  ]
                },
                {
                  "properties": {
                    "images": {
                      "minItems": 1,
                      "type": "array"
                    }
                  },
                  "required": [
                    "images"
                  ]
                }
              ]
            },
            "then": {
              "properties": {
                "extra": {
                  "properties": {
                    "moderation": {
                      "type": "null"
                    }
                  }
                }
              }
            }
          },
          {
            "if": {
              "properties": {
                "output_format": {
                  "const": "gif"
                }
              },
              "required": [
                "output_format"
              ]
            },
            "then": {
              "not": {
                "required": [
                  "mask"
                ]
              }
            }
          },
          {
            "if": {
              "not": {
                "properties": {
                  "output_format": {
                    "const": "gif"
                  }
                },
                "required": [
                  "output_format"
                ]
              }
            },
            "then": {
              "properties": {
                "frame_count": {
                  "type": "null"
                },
                "frame_duration_ms": {
                  "type": "null"
                }
              }
            }
          },
          {
            "if": {
              "not": {
                "properties": {
                  "output_format": {
                    "const": "gif"
                  }
                },
                "required": [
                  "output_format"
                ]
              }
            },
            "then": {
              "properties": {
                "size": {
                  "anyOf": [
                    {
                      "const": "auto",
                      "type": "string",
                      "x-sizing": {
                        "kind": "dimensions",
                        "mode": "auto"
                      }
                    },
                    {
                      "pattern": "^[1-9][0-9]*x[1-9][0-9]*$",
                      "type": "string",
                      "x-sizing": {
                        "constraints": {
                          "aspectRatio": {
                            "maximum": "3:1",
                            "minimum": "1:3"
                          },
                          "height": {
                            "maximum": 3840,
                            "multipleOf": 16
                          },
                          "pixels": {
                            "maximum": 8294400,
                            "minimum": 655360
                          },
                          "width": {
                            "maximum": 3840,
                            "multipleOf": 16
                          }
                        },
                        "kind": "dimensions",
                        "mode": "custom"
                      }
                    },
                    {
                      "type": "null"
                    }
                  ]
                }
              }
            }
          },
          {
            "if": {
              "required": [
                "markup"
              ]
            },
            "then": {
              "allOf": [
                {
                  "anyOf": [
                    {
                      "required": [
                        "image"
                      ]
                    },
                    {
                      "properties": {
                        "images": {
                          "minItems": 1,
                          "type": "array"
                        }
                      },
                      "required": [
                        "images"
                      ]
                    }
                  ]
                },
                {
                  "not": {
                    "required": [
                      "mask"
                    ]
                  }
                }
              ]
            }
          }
        ],
        "properties": {
          "async": {
            "default": false,
            "type": "boolean"
          },
          "complexity": {
            "description": "Planning effort spent before rendering, independent of quality. Allowed values depend on the model.",
            "enum": [
              "low",
              "medium",
              "high",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "background": {
                "default": "auto",
                "description": "Transparent backgrounds require PNG or WebP. An omitted or null output_format uses the default PNG format.",
                "enum": [
                  "auto",
                  "opaque",
                  "transparent",
                  null
                ],
                "type": [
                  "string",
                  "null"
                ],
                "x-doc": "https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/dall-e#transparency",
                "x-providers": {
                  "edit": {
                    "to": [
                      "background"
                    ]
                  },
                  "generate": {
                    "to": [
                      "background"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "moderation": {
                "default": "auto",
                "description": "Generation only in this template. Non-null values are disabled for edits pending verification of the multipart edit contract.",
                "enum": [
                  "auto",
                  "low",
                  null
                ],
                "type": [
                  "string",
                  "null"
                ],
                "x-doc": "https://developers.openai.com/api/reference/resources/images/methods/generate",
                "x-providers": {
                  "edit": {
                    "to": [
                      "moderation"
                    ]
                  },
                  "generate": {
                    "to": [
                      "moderation"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "output_compression": {
                "default": 100,
                "description": "Compression percentage. An explicit integer requires output_format=jpeg or webp; null is treated as unspecified.",
                "maximum": 100,
                "minimum": 0,
                "type": [
                  "integer",
                  "null"
                ],
                "x-doc": "https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/dall-e#compression",
                "x-providers": {
                  "edit": {
                    "to": [
                      "output_compression"
                    ]
                  },
                  "generate": {
                    "to": [
                      "output_compression"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "quality": {
                "default": "auto",
                "description": "Deprecated: use top-level quality. Kept for compatibility; ignored when top-level quality is set.",
                "enum": [
                  "low",
                  "medium",
                  "high",
                  "xhigh",
                  "max",
                  "auto",
                  null
                ],
                "type": [
                  "string",
                  "null"
                ],
                "x-doc": "https://developers.openai.com/api/reference/resources/images/methods/generate",
                "x-providers": {
                  "edit": {
                    "to": [
                      "quality"
                    ]
                  },
                  "generate": {
                    "to": [
                      "quality"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "user": {
                "description": "Unique end-user identifier, helps OpenAI monitor abuse",
                "type": "string",
                "x-doc": "https://developers.openai.com/api/reference/resources/images/methods/generate",
                "x-providers": {
                  "edit": {
                    "to": [
                      "user"
                    ]
                  },
                  "generate": {
                    "to": [
                      "user"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "frame_count": {
            "description": "Number of animation frames; only valid when output_format is gif.",
            "maximum": 16,
            "minimum": 2,
            "type": [
              "integer",
              "null"
            ],
            "x-evidence": "strong"
          },
          "frame_duration_ms": {
            "description": "Delay per animation frame in milliseconds; only valid when output_format is gif.",
            "maximum": 2000,
            "minimum": 20,
            "type": [
              "integer",
              "null"
            ],
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "maxItems": 16,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "markup": {
            "description": "Annotation layer for markup-guided edits: a transparent PNG with the same dimensions as the first input image (URL or base64). Applies to the first input image; cannot be combined with mask.",
            "minLength": 1,
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "type": "string",
            "x-capability": "supports_edit",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "mask": {
            "description": "Edit mask indicating the region to modify (used with image for /v1/images/edits).",
            "minLength": 1,
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "type": "string",
            "x-capability": "supports_edit",
            "x-evidence": "weak",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": 1,
            "description": "Number of images to generate.",
            "maximum": 10,
            "minimum": 1,
            "type": [
              "integer",
              "null"
            ],
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "output_format": {
            "anyOf": [
              {
                "const": "png"
              },
              {
                "const": "jpeg"
              },
              {
                "const": "webp"
              },
              {
                "const": "gif"
              },
              {
                "const": "svg"
              },
              {
                "const": null
              }
            ],
            "default": "png",
            "description": "Output image format.",
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "maxLength": 32000,
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "quality": {
            "description": "Output quality tier. Allowed values depend on the model.",
            "enum": [
              "low",
              "medium",
              "high",
              "xhigh",
              "max",
              "auto",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-capability": "supports_quality",
            "x-evidence": "strong"
          },
          "size": {
            "anyOf": [
              {
                "const": "auto",
                "type": "string",
                "x-sizing": {
                  "kind": "dimensions",
                  "mode": "auto"
                }
              },
              {
                "pattern": "^[1-9][0-9]*x[1-9][0-9]*$",
                "type": "string",
                "x-sizing": {
                  "constraints": {
                    "aspectRatio": {
                      "maximum": "3:1",
                      "minimum": "1:3"
                    },
                    "height": {
                      "maximum": 3840,
                      "multipleOf": 16
                    },
                    "pixels": {
                      "maximum": 8294400
                    },
                    "width": {
                      "maximum": 3840,
                      "multipleOf": 16
                    }
                  },
                  "kind": "dimensions",
                  "mode": "custom"
                }
              },
              {
                "type": "null"
              }
            ],
            "description": "Image size in {width}x{height} format, or auto for model-selected size. Mutually exclusive with aspect_ratio (the vendor edge picks one at runtime).",
            "x-evidence": "strong"
          },
          "svg": {
            "additionalProperties": false,
            "properties": {
              "model": {
                "minLength": 1,
                "type": "string"
              },
              "reasoning": {
                "additionalProperties": false,
                "properties": {
                  "effort": {
                    "type": "string"
                  }
                },
                "type": "object"
              }
            },
            "type": "object"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model"
        ],
        "type": "object"
      }
    },
    {
      "id": "ideogram-vector-1",
      "name": "Ideogram Vector 1",
      "description": "Ideogram Vector 1.0 is Ideogram’s first AI vector (SVG) generation model. It can directly generate high-quality, editable vector graphics from text prompts or existing images.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.353
        },
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.22
        },
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.143
        },
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.176
        },
        {
          "billable": "vectorize",
          "unit": "image",
          "cost_usd": 0.11
        }
      ],
      "schema": {
        "additionalProperties": false,
        "allOf": [
          {
            "anyOf": [
              {
                "required": [
                  "prompt"
                ]
              },
              {
                "required": [
                  "images"
                ]
              },
              {
                "required": [
                  "image"
                ]
              },
              {
                "not": {
                  "required": [
                    "model"
                  ]
                }
              }
            ]
          },
          {
            "if": {
              "not": {
                "required": [
                  "prompt"
                ]
              }
            },
            "then": {
              "properties": {
                "images": {
                  "maxItems": 1
                },
                "n": {
                  "maximum": 1
                }
              }
            }
          }
        ],
        "properties": {
          "aspect_ratio": {
            "anyOf": [
              {
                "enum": [
                  "1:4",
                  "1:3",
                  "1:2",
                  "9:16",
                  "10:16",
                  "2:3",
                  "3:4",
                  "4:5",
                  "1:1",
                  "5:4",
                  "4:3",
                  "3:2",
                  "16:10",
                  "16:9",
                  "2:1",
                  "3:1",
                  "4:1"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "enum"
                }
              },
              {
                "const": "auto",
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "auto"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "auto",
            "description": "Aspect ratio, or auto when supported by the model. Mutually exclusive with size.",
            "x-evidence": "strong"
          },
          "async": {
            "default": false,
            "type": "boolean"
          },
          "extra": {
            "additionalProperties": true,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "mode": {
                "default": "default",
                "description": "Vectorize detail level: simple draws fewer, simpler shapes; default keeps more fine detail",
                "enum": [
                  "simple",
                  "default"
                ],
                "type": "string",
                "x-doc": "https://developer.ideogram.ai/v2/api-reference/vectors/image-to-svg",
                "x-providers": {
                  "vectorize": {
                    "to": [
                      "mode"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "vectorize",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": 1,
            "description": "Number of images to generate.",
            "maximum": 8,
            "minimum": 1,
            "type": [
              "integer",
              "null"
            ],
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "maxLength": 9500,
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "quality": {
            "default": "medium",
            "description": "Output quality tier. Allowed values depend on the model.",
            "enum": [
              "low",
              "medium",
              "high"
            ],
            "type": [
              "string",
              "null"
            ],
            "x-capability": "supports_quality",
            "x-evidence": "strong"
          },
          "response_format": {
            "default": "url",
            "description": "Preferred response format. url=download proxy via content_url; b64_json=inline for small images.",
            "enum": [
              "url",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "seed": {
            "description": "Random seed for reproducibility.",
            "maximum": 2147483647,
            "minimum": 0,
            "type": [
              "integer",
              "null"
            ],
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model"
        ],
        "type": "object"
      }
    },
    {
      "id": "grok-imagine-image-2.0",
      "name": "Grok Imagine Image 2.0",
      "description": "grok-imagine-image-2.0 is Grok's text-to-image model, supporting image generation and image editing using up to 5 reference images.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "image_generation",
          "unit": "image",
          "cost_usd": 0.044
        },
        {
          "billable": "image_generation",
          "unit": "image",
          "cost_usd": 0.055
        },
        {
          "billable": "image_generation",
          "unit": "image",
          "cost_usd": 0.066
        },
        {
          "billable": "image_generation",
          "unit": "image",
          "cost_usd": 0.077
        },
        {
          "billable": "image_generation",
          "unit": "image",
          "cost_usd": 0.088
        },
        {
          "billable": "image_input",
          "unit": "image",
          "cost_usd": 0.011
        }
      ],
      "schema": {
        "additionalProperties": false,
        "properties": {
          "aspect_ratio": {
            "anyOf": [
              {
                "enum": [
                  "1:1",
                  "16:9",
                  "9:16",
                  "4:3",
                  "3:4",
                  "3:2",
                  "2:3",
                  "2:1",
                  "1:2",
                  "19.5:9",
                  "9:19.5",
                  "20:9",
                  "9:20",
                  "21:9",
                  "5:2"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "enum"
                }
              },
              {
                "const": "auto",
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "auto"
                }
              },
              {
                "type": "null"
              }
            ],
            "description": "Aspect ratio, or auto when supported by the model. Mutually exclusive with size.",
            "x-evidence": "strong"
          },
          "async": {
            "default": false,
            "type": "boolean"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "maxItems": 5,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": 1,
            "description": "Number of images to generate.",
            "maximum": 10,
            "minimum": 1,
            "type": [
              "integer",
              "null"
            ],
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "resolution": {
            "anyOf": [
              {
                "enum": [
                  "1K",
                  "1.5K",
                  "2K"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "description": "Output image resolution tier. May be used with aspect_ratio; not exposed with exact size on the same implement.",
            "x-evidence": "strong"
          },
          "response_format": {
            "default": "url",
            "description": "Preferred response format. url=download proxy via content_url; b64_json=inline for small images.",
            "enum": [
              "url",
              "b64_json",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "gemini-nano-banana-2.1",
      "name": "Gemini Nano Banana 2.1",
      "description": "Gemini Nano Banana 2.1 (gemini-nano-banana-2.1) is Google's latest high-efficiency image generation and conversational editing model. As an upgraded version of Nano Banana 2 (Gemini 3.1 Flash Image), it significantly improves visual quality, prompt adherence, role consistency in multi-turn conversations, and text rendering while maintaining Flash-level speed and cost efficiency. It can be regarded as a more efficient counterpart to Gemini 3 Pro Image (Nano Banana Pro).",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "cached_tokens",
          "unit": "million_tokens",
          "cost_usd": 0.15
        },
        {
          "billable": "completion_tokens",
          "unit": "million_tokens",
          "cost_usd": 7.5
        },
        {
          "billable": "input_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 1.5
        },
        {
          "billable": "output_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 30
        },
        {
          "billable": "prompt_tokens",
          "unit": "million_tokens",
          "cost_usd": 1.5
        },
        {
          "billable": "web_search_requests",
          "unit": "request",
          "cost_usd": 0.014
        }
      ],
      "schema": {
        "additionalProperties": false,
        "properties": {
          "aspect_ratio": {
            "anyOf": [
              {
                "enum": [
                  "1:1",
                  "3:2",
                  "2:3",
                  "3:4",
                  "4:3",
                  "4:5",
                  "5:4",
                  "1:4",
                  "4:1",
                  "1:8",
                  "8:1",
                  "9:16",
                  "16:9",
                  "21:9"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": null,
            "description": "Aspect ratio, or auto when supported by the model. Mutually exclusive with size.",
            "x-evidence": "strong"
          },
          "async": {
            "default": false,
            "type": "boolean"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {},
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": 1,
            "description": "Number of images to generate.",
            "minimum": 1,
            "type": [
              "integer",
              "null"
            ],
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "resolution": {
            "anyOf": [
              {
                "enum": [
                  "1K",
                  "2K",
                  "4K"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              }
            ],
            "description": "Output image resolution tier. May be used with aspect_ratio; not exposed with exact size on the same implement.",
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "gpt-image-2.5-flare",
      "name": "GPT Image 2.5 Flare",
      "description": "GPT-Image-2.5 Flare is OpenAI's latest image model, the fastest and suited for everyday high-quality image generation. It accepts text and image inputs and produces image outputs. The model supports quality settings: low, medium, high, xhigh, max, and auto.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "cached_tokens",
          "unit": "million_tokens",
          "cost_usd": 1.25
        },
        {
          "billable": "completion_tokens",
          "unit": "million_tokens",
          "cost_usd": 10
        },
        {
          "billable": "input_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 8
        },
        {
          "billable": "output_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 30
        },
        {
          "billable": "prompt_tokens",
          "unit": "million_tokens",
          "cost_usd": 5
        },
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.053
        },
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.041
        },
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.006
        },
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.005
        },
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.211
        },
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.165
        },
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.013
        },
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.01
        },
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.094
        },
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.074
        },
        {
          "billable": "web_search_requests",
          "unit": "request",
          "cost_usd": 0.025
        }
      ],
      "schema": {
        "additionalProperties": false,
        "allOf": [
          {
            "if": {
              "required": [
                "mask"
              ]
            },
            "then": {
              "anyOf": [
                {
                  "required": [
                    "image"
                  ]
                },
                {
                  "properties": {
                    "images": {
                      "minItems": 1,
                      "type": "array"
                    }
                  },
                  "required": [
                    "images"
                  ]
                }
              ]
            }
          },
          {
            "if": {
              "properties": {
                "extra": {
                  "properties": {
                    "background": {
                      "const": "transparent"
                    }
                  },
                  "required": [
                    "background"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "extra"
              ]
            },
            "then": {
              "properties": {
                "output_format": {
                  "anyOf": [
                    {
                      "const": "png"
                    },
                    {
                      "const": "webp"
                    },
                    {
                      "const": null
                    }
                  ]
                }
              }
            }
          },
          {
            "if": {
              "properties": {
                "extra": {
                  "properties": {
                    "output_compression": {
                      "type": "integer"
                    }
                  },
                  "required": [
                    "output_compression"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "extra"
              ]
            },
            "then": {
              "properties": {
                "output_format": {
                  "anyOf": [
                    {
                      "const": "jpeg"
                    },
                    {
                      "const": "webp"
                    }
                  ]
                }
              },
              "required": [
                "output_format"
              ]
            }
          },
          {
            "if": {
              "anyOf": [
                {
                  "required": [
                    "image"
                  ]
                },
                {
                  "properties": {
                    "images": {
                      "minItems": 1,
                      "type": "array"
                    }
                  },
                  "required": [
                    "images"
                  ]
                }
              ]
            },
            "then": {
              "properties": {
                "extra": {
                  "properties": {
                    "moderation": {
                      "type": "null"
                    }
                  }
                }
              }
            }
          }
        ],
        "properties": {
          "async": {
            "default": false,
            "type": "boolean"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "background": {
                "default": "auto",
                "description": "Transparent backgrounds require PNG or WebP. An omitted or null output_format uses the default PNG format.",
                "enum": [
                  "auto",
                  "opaque",
                  "transparent",
                  null
                ],
                "type": [
                  "string",
                  "null"
                ],
                "x-doc": "https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/dall-e#transparency",
                "x-providers": {
                  "edit": {
                    "to": [
                      "background"
                    ]
                  },
                  "generate": {
                    "to": [
                      "background"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "moderation": {
                "default": "auto",
                "description": "Generation only in this template. Non-null values are disabled for edits pending verification of the multipart edit contract.",
                "enum": [
                  "auto",
                  "low",
                  null
                ],
                "type": [
                  "string",
                  "null"
                ],
                "x-doc": "https://developers.openai.com/api/reference/resources/images/methods/generate",
                "x-providers": {
                  "edit": {
                    "to": [
                      "moderation"
                    ]
                  },
                  "generate": {
                    "to": [
                      "moderation"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "output_compression": {
                "default": 100,
                "description": "Compression percentage. An explicit integer requires output_format=jpeg or webp; null is treated as unspecified.",
                "maximum": 100,
                "minimum": 0,
                "type": [
                  "integer",
                  "null"
                ],
                "x-doc": "https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/dall-e#compression",
                "x-providers": {
                  "edit": {
                    "to": [
                      "output_compression"
                    ]
                  },
                  "generate": {
                    "to": [
                      "output_compression"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "quality": {
                "default": "auto",
                "description": "GPT-Image-2.5 output quality.",
                "enum": [
                  "low",
                  "medium",
                  "high",
                  "xhigh",
                  "max",
                  "auto",
                  null
                ],
                "type": [
                  "string",
                  "null"
                ],
                "x-doc": "https://developers.openai.com/api/reference/resources/images/methods/generate",
                "x-providers": {
                  "edit": {
                    "to": [
                      "quality"
                    ]
                  },
                  "generate": {
                    "to": [
                      "quality"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "user": {
                "description": "Unique end-user identifier, helps OpenAI monitor abuse",
                "type": "string",
                "x-doc": "https://developers.openai.com/api/reference/resources/images/methods/generate",
                "x-providers": {
                  "edit": {
                    "to": [
                      "user"
                    ]
                  },
                  "generate": {
                    "to": [
                      "user"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "maxItems": 16,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "mask": {
            "description": "Edit mask indicating the region to modify (used with image for /v1/images/edits).",
            "minLength": 1,
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "type": "string",
            "x-capability": "supports_edit",
            "x-evidence": "weak",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": 1,
            "description": "Number of images to generate.",
            "maximum": 10,
            "minimum": 1,
            "type": [
              "integer",
              "null"
            ],
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "output_format": {
            "anyOf": [
              {
                "const": "png"
              },
              {
                "const": "jpeg"
              },
              {
                "const": "webp"
              },
              {
                "const": null
              }
            ],
            "default": "png",
            "description": "Output image format.",
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "maxLength": 32000,
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "size": {
            "anyOf": [
              {
                "const": "auto",
                "type": "string",
                "x-sizing": {
                  "kind": "dimensions",
                  "mode": "auto"
                }
              },
              {
                "pattern": "^[1-9][0-9]*x[1-9][0-9]*$",
                "type": "string",
                "x-sizing": {
                  "constraints": {
                    "aspectRatio": {
                      "maximum": "3:1",
                      "minimum": "1:3"
                    },
                    "height": {
                      "maximum": 3840,
                      "multipleOf": 16
                    },
                    "pixels": {
                      "maximum": 8294400,
                      "minimum": 655360
                    },
                    "width": {
                      "maximum": 3840,
                      "multipleOf": 16
                    }
                  },
                  "kind": "dimensions",
                  "mode": "custom"
                }
              },
              {
                "type": "null"
              }
            ],
            "description": "Image size in {width}x{height} format, or auto for model-selected size. Mutually exclusive with aspect_ratio (the vendor edge picks one at runtime).",
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "gpt-image-2.5-sunburst",
      "name": "GPT Image 2.5 Sunburst",
      "description": "GPT Image 2.5 Sunburst is OpenAI's latest image model, capable of generating and editing images from text and image inputs. It is suitable for workflows that require extremely high editing precision. The model supports quality settings: low, medium, high, xhigh, max, and auto.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "cached_tokens",
          "unit": "million_tokens",
          "cost_usd": 1.25
        },
        {
          "billable": "completion_tokens",
          "unit": "million_tokens",
          "cost_usd": 10
        },
        {
          "billable": "input_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 8
        },
        {
          "billable": "output_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 30
        },
        {
          "billable": "prompt_tokens",
          "unit": "million_tokens",
          "cost_usd": 5
        },
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.053
        },
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.041
        },
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.006
        },
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.005
        },
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.211
        },
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.165
        },
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.013
        },
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.01
        },
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.094
        },
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.074
        },
        {
          "billable": "web_search_requests",
          "unit": "request",
          "cost_usd": 0.025
        }
      ],
      "schema": {
        "additionalProperties": false,
        "allOf": [
          {
            "if": {
              "required": [
                "mask"
              ]
            },
            "then": {
              "anyOf": [
                {
                  "required": [
                    "image"
                  ]
                },
                {
                  "properties": {
                    "images": {
                      "minItems": 1,
                      "type": "array"
                    }
                  },
                  "required": [
                    "images"
                  ]
                }
              ]
            }
          },
          {
            "if": {
              "properties": {
                "extra": {
                  "properties": {
                    "background": {
                      "const": "transparent"
                    }
                  },
                  "required": [
                    "background"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "extra"
              ]
            },
            "then": {
              "properties": {
                "output_format": {
                  "anyOf": [
                    {
                      "const": "png"
                    },
                    {
                      "const": "webp"
                    },
                    {
                      "const": null
                    }
                  ]
                }
              }
            }
          },
          {
            "if": {
              "properties": {
                "extra": {
                  "properties": {
                    "output_compression": {
                      "type": "integer"
                    }
                  },
                  "required": [
                    "output_compression"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "extra"
              ]
            },
            "then": {
              "properties": {
                "output_format": {
                  "anyOf": [
                    {
                      "const": "jpeg"
                    },
                    {
                      "const": "webp"
                    }
                  ]
                }
              },
              "required": [
                "output_format"
              ]
            }
          },
          {
            "if": {
              "anyOf": [
                {
                  "required": [
                    "image"
                  ]
                },
                {
                  "properties": {
                    "images": {
                      "minItems": 1,
                      "type": "array"
                    }
                  },
                  "required": [
                    "images"
                  ]
                }
              ]
            },
            "then": {
              "properties": {
                "extra": {
                  "properties": {
                    "moderation": {
                      "type": "null"
                    }
                  }
                }
              }
            }
          }
        ],
        "properties": {
          "async": {
            "default": false,
            "type": "boolean"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "background": {
                "default": "auto",
                "description": "Transparent backgrounds require PNG or WebP. An omitted or null output_format uses the default PNG format.",
                "enum": [
                  "auto",
                  "opaque",
                  "transparent",
                  null
                ],
                "type": [
                  "string",
                  "null"
                ],
                "x-doc": "https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/dall-e#transparency",
                "x-providers": {
                  "edit": {
                    "to": [
                      "background"
                    ]
                  },
                  "generate": {
                    "to": [
                      "background"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "moderation": {
                "default": "auto",
                "description": "Generation only in this template. Non-null values are disabled for edits pending verification of the multipart edit contract.",
                "enum": [
                  "auto",
                  "low",
                  null
                ],
                "type": [
                  "string",
                  "null"
                ],
                "x-doc": "https://developers.openai.com/api/reference/resources/images/methods/generate",
                "x-providers": {
                  "edit": {
                    "to": [
                      "moderation"
                    ]
                  },
                  "generate": {
                    "to": [
                      "moderation"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "output_compression": {
                "default": 100,
                "description": "Compression percentage. An explicit integer requires output_format=jpeg or webp; null is treated as unspecified.",
                "maximum": 100,
                "minimum": 0,
                "type": [
                  "integer",
                  "null"
                ],
                "x-doc": "https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/dall-e#compression",
                "x-providers": {
                  "edit": {
                    "to": [
                      "output_compression"
                    ]
                  },
                  "generate": {
                    "to": [
                      "output_compression"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "quality": {
                "default": "auto",
                "description": "GPT-Image-2.5 output quality.",
                "enum": [
                  "low",
                  "medium",
                  "high",
                  "xhigh",
                  "max",
                  "auto",
                  null
                ],
                "type": [
                  "string",
                  "null"
                ],
                "x-doc": "https://developers.openai.com/api/reference/resources/images/methods/generate",
                "x-providers": {
                  "edit": {
                    "to": [
                      "quality"
                    ]
                  },
                  "generate": {
                    "to": [
                      "quality"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "user": {
                "description": "Unique end-user identifier, helps OpenAI monitor abuse",
                "type": "string",
                "x-doc": "https://developers.openai.com/api/reference/resources/images/methods/generate",
                "x-providers": {
                  "edit": {
                    "to": [
                      "user"
                    ]
                  },
                  "generate": {
                    "to": [
                      "user"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "maxItems": 16,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "mask": {
            "description": "Edit mask indicating the region to modify (used with image for /v1/images/edits).",
            "minLength": 1,
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "type": "string",
            "x-capability": "supports_edit",
            "x-evidence": "weak",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": 1,
            "description": "Number of images to generate.",
            "maximum": 10,
            "minimum": 1,
            "type": [
              "integer",
              "null"
            ],
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "output_format": {
            "anyOf": [
              {
                "const": "png"
              },
              {
                "const": "jpeg"
              },
              {
                "const": "webp"
              },
              {
                "const": null
              }
            ],
            "default": "png",
            "description": "Output image format.",
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "maxLength": 32000,
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "size": {
            "anyOf": [
              {
                "const": "auto",
                "type": "string",
                "x-sizing": {
                  "kind": "dimensions",
                  "mode": "auto"
                }
              },
              {
                "pattern": "^[1-9][0-9]*x[1-9][0-9]*$",
                "type": "string",
                "x-sizing": {
                  "constraints": {
                    "aspectRatio": {
                      "maximum": "3:1",
                      "minimum": "1:3"
                    },
                    "height": {
                      "maximum": 3840,
                      "multipleOf": 16
                    },
                    "pixels": {
                      "maximum": 8294400,
                      "minimum": 655360
                    },
                    "width": {
                      "maximum": 3840,
                      "multipleOf": 16
                    }
                  },
                  "kind": "dimensions",
                  "mode": "custom"
                }
              },
              {
                "type": "null"
              }
            ],
            "description": "Image size in {width}x{height} format, or auto for model-selected size. Mutually exclusive with aspect_ratio (the vendor edge picks one at runtime).",
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "mai-image-2.6",
      "name": "Mai Image 2.6",
      "description": "MAI-Image-2.6 is Microsoft's latest image-generation and editing model. It can generate images from text prompts and supports image-guided editing in multiple aspect ratios.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "completion_tokens",
          "unit": "million_tokens",
          "cost_usd": 5
        },
        {
          "billable": "input_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 8
        },
        {
          "billable": "output_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 38
        },
        {
          "billable": "prompt_tokens",
          "unit": "million_tokens",
          "cost_usd": 5
        },
        {
          "billable": "web_search_requests",
          "unit": "request",
          "cost_usd": 0.025
        }
      ],
      "schema": {
        "additionalProperties": false,
        "allOf": [
          {
            "if": {
              "not": {
                "anyOf": [
                  {
                    "required": [
                      "image"
                    ]
                  },
                  {
                    "properties": {
                      "extra": {
                        "properties": {
                          "auto_aspect_ratio": {
                            "const": true
                          }
                        },
                        "required": [
                          "auto_aspect_ratio"
                        ],
                        "type": "object"
                      }
                    },
                    "required": [
                      "extra"
                    ]
                  }
                ]
              },
              "properties": {
                "size": {
                  "pattern": "^[0-9]+x[0-9]+$",
                  "type": "string"
                }
              },
              "required": [
                "size"
              ]
            },
            "then": {
              "properties": {
                "size": {
                  "description": "For image generation with auto_aspect_ratio disabled, explicit width and height must each be at least 768 pixels.",
                  "pattern": "^0*(76[89]|7[7-9][0-9]|[89][0-9]{2}|[1-9][0-9]{3,})x0*(76[89]|7[7-9][0-9]|[89][0-9]{2}|[1-9][0-9]{3,})$"
                }
              }
            }
          }
        ],
        "properties": {
          "async": {
            "default": false,
            "type": "boolean"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "auto_aspect_ratio": {
                "default": false,
                "description": "Let MAI choose the output aspect ratio from the prompt.",
                "type": "boolean",
                "x-doc": "https://learn.microsoft.com/en-us/azure/ai-foundry/foundry-models/how-to/use-image-models",
                "x-providers": {
                  "edit": {
                    "to": [
                      "auto_aspect_ratio"
                    ]
                  },
                  "generate": {
                    "to": [
                      "auto_aspect_ratio"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "web_grounding": {
                "default": false,
                "description": "Let MAI use Bing Search context when generating the image.",
                "type": "boolean",
                "x-doc": "https://learn.microsoft.com/en-us/azure/ai-foundry/foundry-models/how-to/use-image-models",
                "x-providers": {
                  "edit": {
                    "to": [
                      "web_grounding"
                    ]
                  },
                  "generate": {
                    "to": [
                      "web_grounding"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "output_format": {
            "default": "png",
            "description": "Output image format.",
            "enum": [
              "png"
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "resolution": {
            "description": "Output image resolution tier. May be used with aspect_ratio; not exposed with exact size on the same implement.",
            "enum": [
              "512",
              "1K",
              "2K",
              "4K"
            ],
            "type": "string",
            "x-evidence": "strong"
          },
          "response_format": {
            "default": "url",
            "description": "Preferred response format. url=download proxy via content_url; b64_json=inline for small images.",
            "enum": [
              "url",
              "b64_json",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "size": {
            "anyOf": [
              {
                "const": "auto"
              },
              {
                "pattern": "^[0-9]+x[0-9]+$",
                "type": "string"
              },
              {
                "const": null
              }
            ],
            "description": "Image size in {width}x{height} format. Mutually exclusive with aspect_ratio (the vendor edge picks one at runtime).",
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "mai-image-2.6-flash",
      "name": "Mai Image 2.6 Flash",
      "description": "MAI-Image-2.6 Flash is Microsoft’s low-latency version of the latest image model MAI-Image-2.6. It supports image generation in multiple aspect ratios and image-guided editing.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "completion_tokens",
          "unit": "million_tokens",
          "cost_usd": 1.75
        },
        {
          "billable": "input_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 2.50005
        },
        {
          "billable": "output_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 18.99975
        },
        {
          "billable": "prompt_tokens",
          "unit": "million_tokens",
          "cost_usd": 1.75
        },
        {
          "billable": "web_search_requests",
          "unit": "request",
          "cost_usd": 0.025
        }
      ],
      "schema": {
        "additionalProperties": false,
        "allOf": [
          {
            "if": {
              "not": {
                "anyOf": [
                  {
                    "required": [
                      "image"
                    ]
                  },
                  {
                    "properties": {
                      "extra": {
                        "properties": {
                          "auto_aspect_ratio": {
                            "const": true
                          }
                        },
                        "required": [
                          "auto_aspect_ratio"
                        ],
                        "type": "object"
                      }
                    },
                    "required": [
                      "extra"
                    ]
                  }
                ]
              },
              "properties": {
                "size": {
                  "pattern": "^[0-9]+x[0-9]+$",
                  "type": "string"
                }
              },
              "required": [
                "size"
              ]
            },
            "then": {
              "properties": {
                "size": {
                  "description": "For image generation with auto_aspect_ratio disabled, explicit width and height must each be at least 768 pixels.",
                  "pattern": "^0*(76[89]|7[7-9][0-9]|[89][0-9]{2}|[1-9][0-9]{3,})x0*(76[89]|7[7-9][0-9]|[89][0-9]{2}|[1-9][0-9]{3,})$"
                }
              }
            }
          }
        ],
        "properties": {
          "async": {
            "default": false,
            "type": "boolean"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "auto_aspect_ratio": {
                "default": false,
                "description": "Let MAI choose the output aspect ratio from the prompt.",
                "type": "boolean",
                "x-doc": "https://learn.microsoft.com/en-us/azure/ai-foundry/foundry-models/how-to/use-image-models",
                "x-providers": {
                  "edit": {
                    "to": [
                      "auto_aspect_ratio"
                    ]
                  },
                  "generate": {
                    "to": [
                      "auto_aspect_ratio"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "web_grounding": {
                "default": false,
                "description": "Let MAI use Bing Search context when generating the image.",
                "type": "boolean",
                "x-doc": "https://learn.microsoft.com/en-us/azure/ai-foundry/foundry-models/how-to/use-image-models",
                "x-providers": {
                  "edit": {
                    "to": [
                      "web_grounding"
                    ]
                  },
                  "generate": {
                    "to": [
                      "web_grounding"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "output_format": {
            "default": "png",
            "description": "Output image format.",
            "enum": [
              "png"
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "resolution": {
            "description": "Output image resolution tier. May be used with aspect_ratio; not exposed with exact size on the same implement.",
            "enum": [
              "512",
              "1K",
              "2K",
              "4K"
            ],
            "type": "string",
            "x-evidence": "strong"
          },
          "response_format": {
            "default": "url",
            "description": "Preferred response format. url=download proxy via content_url; b64_json=inline for small images.",
            "enum": [
              "url",
              "b64_json",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "size": {
            "anyOf": [
              {
                "const": "auto"
              },
              {
                "pattern": "^[0-9]+x[0-9]+$",
                "type": "string"
              },
              {
                "const": null
              }
            ],
            "description": "Image size in {width}x{height} format. Mutually exclusive with aspect_ratio (the vendor edge picks one at runtime).",
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "agnes-image-2.1-flash",
      "name": "Agnes Image 2.1 Flash",
      "description": "Agnes Image 2.1 Flash is Agnes AI’s high-performance image generation and image editing model, supporting text-to-image, image-to-image, and multi-image composition. It is suitable for creative design, marketing visuals, e-commerce product images, and social content production.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "image_generation",
          "unit": "image",
          "cost_usd": 0.01
        },
        {
          "billable": "image_generation",
          "unit": "image",
          "cost_usd": 0.018
        },
        {
          "billable": "image_generation",
          "unit": "image",
          "cost_usd": 0.021
        },
        {
          "billable": "image_generation",
          "unit": "image",
          "cost_usd": 0.024
        },
        {
          "billable": "image_input",
          "unit": "image",
          "cost_usd": 0.003
        }
      ],
      "schema": {
        "additionalProperties": false,
        "properties": {
          "aspect_ratio": {
            "anyOf": [
              {
                "enum": [
                  "16:9",
                  "9:16",
                  "1:1",
                  "4:3",
                  "3:4",
                  "3:2",
                  "2:3",
                  "21:9"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "1:1",
            "description": "Aspect ratio, or auto when supported by the model. Mutually exclusive with size.",
            "x-evidence": "strong"
          },
          "async": {
            "default": false,
            "type": "boolean"
          },
          "extra": {
            "additionalProperties": true,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "response_format": {
            "default": "url",
            "description": "Preferred response format. url=download proxy via content_url; b64_json=inline for small images.",
            "enum": [
              "url",
              "b64_json",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "size": {
            "anyOf": [
              {
                "enum": [
                  "1K",
                  "2K",
                  "3K",
                  "4K"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              },
              {
                "pattern": "^[1-9][0-9]*x[1-9][0-9]*$",
                "type": "string",
                "x-sizing": {
                  "kind": "dimensions",
                  "mode": "custom"
                }
              },
              {
                "type": "null"
              }
            ],
            "description": "Image size in {width}x{height} format, or a resolution tier (e.g. 2K) kept for compatibility. Mutually exclusive with aspect_ratio (the vendor edge picks one at runtime).",
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model",
          "prompt",
          "size"
        ],
        "type": "object"
      }
    },
    {
      "id": "qwen-image-3.0",
      "name": "Qwen Image 3.0",
      "description": "Qwen Image 3.0(qwen-image-3.0) is an image generation and editing model developed by Alibaba Cloud’s Qwen team. It supports text-to-image generation, reference-based creation, and image editing. It is well suited for social media, e-commerce, creative design, and everyday content production, offering a strong balance of image quality and speed. Compared with the Pro version, it is better suited for frequent and large-scale daily creation.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "image_generation",
          "unit": "image",
          "cost_usd": 0.02535
        },
        {
          "billable": "image_input",
          "unit": "image",
          "cost_usd": 0.00286
        }
      ],
      "schema": {
        "additionalProperties": false,
        "not": {
          "anyOf": [
            {
              "required": [
                "image"
              ]
            },
            {
              "properties": {
                "images": {
                  "minItems": 1,
                  "type": "array"
                }
              },
              "required": [
                "images"
              ]
            }
          ],
          "properties": {
            "extra": {
              "properties": {
                "prompt_extend_mode": {
                  "const": "agent"
                }
              },
              "required": [
                "prompt_extend_mode"
              ],
              "type": "object"
            }
          },
          "required": [
            "extra"
          ]
        },
        "properties": {
          "async": {
            "default": false,
            "type": "boolean"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "enable_thinking": {
                "default": true,
                "type": "boolean"
              },
              "prompt_extend": {
                "default": true,
                "description": "Enable positive-prompt rewriting (default true). Direct mode supports text-to-image and image-to-image; agent mode supports text-to-image only. enable_thinking is effective only when prompt_extend is true.",
                "type": "boolean",
                "x-doc": "https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference",
                "x-providers": {
                  "generate": {
                    "to": [
                      "prompt_extend"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "prompt_extend_mode": {
                "default": "direct",
                "enum": [
                  "direct",
                  "agent"
                ],
                "type": "string"
              },
              "watermark": {
                "default": false,
                "description": "Whether to add a watermark, bottom-right text 'AI generated' (under parameters)",
                "type": "boolean",
                "x-doc": "https://help.aliyun.com/zh/model-studio/wan-image-generation-api-reference",
                "x-providers": {
                  "generate": {
                    "to": [
                      "watermark"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "maxItems": 3,
            "minItems": 1,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": 1,
            "description": "Number of images to generate.",
            "maximum": 6,
            "minimum": 1,
            "type": [
              "integer",
              "null"
            ],
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "negative_prompt": {
            "description": "Negative prompt.",
            "type": [
              "string",
              "null"
            ],
            "x-capability": "supports_negative_prompt",
            "x-evidence": "strong"
          },
          "output_format": {
            "default": "png",
            "description": "Output image format.",
            "enum": [
              "png"
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "response_format": {
            "default": "url",
            "description": "URL delivery for this DashScope model. Omitted or null uses url.",
            "enum": [
              "url",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "seed": {
            "description": "Random seed for reproducibility.",
            "maximum": 2147483647,
            "minimum": 0,
            "type": [
              "integer",
              "null"
            ],
            "x-evidence": "strong"
          },
          "size": {
            "anyOf": [
              {
                "pattern": "^[1-9][0-9]*x[1-9][0-9]*$",
                "type": "string",
                "x-sizing": {
                  "constraints": {
                    "aspectRatio": {
                      "maximum": "8:1",
                      "minimum": "1:8"
                    },
                    "pixels": {
                      "maximum": 6553600,
                      "minimum": 262144
                    }
                  },
                  "kind": "dimensions",
                  "mode": "custom"
                }
              },
              {
                "type": "null"
              }
            ],
            "description": "Image size in {width}x{height} format, or auto for model-selected size. Mutually exclusive with aspect_ratio (the vendor edge picks one at runtime).",
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "qwen-image-3.0-pro",
      "name": "Qwen Image 3.0 Pro",
      "description": "Qwen Image 3.0 Pro (qwen-image-3.0-pro) is Alibaba Cloud Qwen’s flagship image generation and editing model. It is designed for advertising, brand visuals, UI, presentations, product imagery, and professional design. Its strengths include complex layouts, accurate Chinese and English text rendering, realistic materials, and reference-based editing. Compared with the standard version, it delivers stronger detail, composition, and commercial-grade visual quality.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "image_generation",
          "unit": "image",
          "cost_usd": 0.03572
        },
        {
          "billable": "image_generation",
          "unit": "image",
          "cost_usd": 0.07143
        },
        {
          "billable": "image_input",
          "unit": "image",
          "cost_usd": 0.00286
        }
      ],
      "schema": {
        "additionalProperties": false,
        "not": {
          "anyOf": [
            {
              "required": [
                "image"
              ]
            },
            {
              "properties": {
                "images": {
                  "minItems": 1,
                  "type": "array"
                }
              },
              "required": [
                "images"
              ]
            }
          ],
          "properties": {
            "extra": {
              "properties": {
                "prompt_extend_mode": {
                  "const": "agent"
                }
              },
              "required": [
                "prompt_extend_mode"
              ],
              "type": "object"
            }
          },
          "required": [
            "extra"
          ]
        },
        "properties": {
          "async": {
            "default": false,
            "type": "boolean"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "enable_thinking": {
                "default": true,
                "type": "boolean"
              },
              "prompt_extend": {
                "default": true,
                "description": "Enable positive-prompt rewriting (default true). Direct mode supports text-to-image and image-to-image; agent mode supports text-to-image only. enable_thinking is effective only when prompt_extend is true.",
                "type": "boolean",
                "x-doc": "https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference",
                "x-providers": {
                  "generate": {
                    "to": [
                      "prompt_extend"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "prompt_extend_mode": {
                "default": "direct",
                "enum": [
                  "direct",
                  "agent"
                ],
                "type": "string"
              },
              "watermark": {
                "default": false,
                "description": "Whether to add a watermark, bottom-right text 'AI generated' (under parameters)",
                "type": "boolean",
                "x-doc": "https://help.aliyun.com/zh/model-studio/wan-image-generation-api-reference",
                "x-providers": {
                  "generate": {
                    "to": [
                      "watermark"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "maxItems": 3,
            "minItems": 1,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": 1,
            "description": "Number of images to generate.",
            "maximum": 6,
            "minimum": 1,
            "type": [
              "integer",
              "null"
            ],
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "negative_prompt": {
            "description": "Negative prompt.",
            "type": [
              "string",
              "null"
            ],
            "x-capability": "supports_negative_prompt",
            "x-evidence": "strong"
          },
          "output_format": {
            "default": "png",
            "description": "Output image format.",
            "enum": [
              "png"
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "response_format": {
            "default": "url",
            "description": "URL delivery for this DashScope model. Omitted or null uses url.",
            "enum": [
              "url",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "seed": {
            "description": "Random seed for reproducibility.",
            "maximum": 2147483647,
            "minimum": 0,
            "type": [
              "integer",
              "null"
            ],
            "x-evidence": "strong"
          },
          "size": {
            "anyOf": [
              {
                "pattern": "^[1-9][0-9]*x[1-9][0-9]*$",
                "type": "string",
                "x-sizing": {
                  "constraints": {
                    "aspectRatio": {
                      "maximum": "8:1",
                      "minimum": "1:8"
                    },
                    "pixels": {
                      "maximum": 6553600,
                      "minimum": 262144
                    }
                  },
                  "kind": "dimensions",
                  "mode": "custom"
                }
              },
              {
                "type": "null"
              }
            ],
            "description": "Image size in {width}x{height} format, or auto for model-selected size. Mutually exclusive with aspect_ratio (the vendor edge picks one at runtime).",
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "gemini-3.1-flash-lite-image",
      "name": "Gemini 3.1 Flash Lite Image",
      "description": "Google's newest, most compact, and most cost-effective image generation and editing model, designed for large-scale use.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "cached_tokens",
          "unit": "million_tokens",
          "cost_usd": 0.025
        },
        {
          "billable": "completion_tokens",
          "unit": "million_tokens",
          "cost_usd": 1.5
        },
        {
          "billable": "input_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 0.25
        },
        {
          "billable": "output_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 30
        },
        {
          "billable": "prompt_tokens",
          "unit": "million_tokens",
          "cost_usd": 0.25
        },
        {
          "billable": "web_search_requests",
          "unit": "request",
          "cost_usd": 0.014
        }
      ],
      "schema": {
        "additionalProperties": false,
        "properties": {
          "aspect_ratio": {
            "anyOf": [
              {
                "enum": [
                  "16:9",
                  "9:16",
                  "1:1",
                  "4:3",
                  "3:4",
                  "3:2",
                  "2:3",
                  "21:9"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": null,
            "description": "Aspect ratio, or auto when supported by the model. Mutually exclusive with size.",
            "x-evidence": "strong"
          },
          "async": {
            "default": false,
            "type": "boolean"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {},
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": 1,
            "description": "Number of images to generate.",
            "minimum": 1,
            "type": [
              "integer",
              "null"
            ],
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "resolution": {
            "anyOf": [
              {
                "enum": [
                  "1K"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              }
            ],
            "description": "Output image resolution tier. May be used with aspect_ratio; not exposed with exact size on the same implement.",
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "gemini-3.1-flash-image",
      "name": "Gemini 3.1 Flash Image",
      "description": "gemini-3.1-flash-image (Nano Banana 2) features professional-grade visual intelligence, lightning-fast efficiency, and realistic, grounded generative capabilities. This model serves as the high-efficiency counterpart to Gemini 3 Pro Image, optimized for speed and high-volume developer use cases.",
      "inputModalities": [
        "text",
        "image",
        "pdf",
        "video"
      ],
      "pricingLines": [
        {
          "billable": "cached_tokens",
          "unit": "million_tokens",
          "cost_usd": 0.05
        },
        {
          "billable": "completion_tokens",
          "unit": "million_tokens",
          "cost_usd": 3
        },
        {
          "billable": "input_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 0.5
        },
        {
          "billable": "output_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 60
        },
        {
          "billable": "prompt_tokens",
          "unit": "million_tokens",
          "cost_usd": 0.5
        },
        {
          "billable": "web_search_requests",
          "unit": "request",
          "cost_usd": 0.014
        }
      ],
      "schema": {
        "additionalProperties": false,
        "properties": {
          "aspect_ratio": {
            "anyOf": [
              {
                "enum": [
                  "1:1",
                  "3:2",
                  "2:3",
                  "3:4",
                  "1:4",
                  "4:1",
                  "4:3",
                  "4:5",
                  "5:4",
                  "1:8",
                  "8:1",
                  "9:16",
                  "16:9",
                  "21:9"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": null,
            "description": "Aspect ratio, or auto when supported by the model. Mutually exclusive with size.",
            "x-evidence": "strong"
          },
          "async": {
            "default": false,
            "type": "boolean"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "imageSize": {
                "default": "1K",
                "deprecated": true,
                "description": "Deprecated alias for canonical resolution; requires uppercase K",
                "enum": [
                  "1K",
                  "2K"
                ],
                "type": "string",
                "x-doc": "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/models/gemini/3-pro-image",
                "x-providers": {
                  "edit": {
                    "to": [
                      "imageSize"
                    ]
                  },
                  "generate": {
                    "to": [
                      "imageSize"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "edit",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": 1,
            "description": "Number of images to generate.",
            "minimum": 1,
            "type": [
              "integer",
              "null"
            ],
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "resolution": {
            "anyOf": [
              {
                "enum": [
                  "1K",
                  "2K",
                  "4K"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              }
            ],
            "description": "Output image resolution tier. May be used with aspect_ratio; not exposed with exact size on the same implement.",
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "gemini-3-pro-image",
      "name": "Gemini 3 Pro Image",
      "description": "Gemini-3-Pro-Image (Nano Banana Pro) is a high-performance image generation and editing model built on Gemini 3 Pro. It delivers enhanced multimodal understanding and real-world semantic reasoning, enabling fast creation of well-structured visual content such as infographics, product sketches, and multi-subject scenes. It can also leverage real-time knowledge through Search grounding. The model excels in text rendering, consistent multi-image blending, and identity preservation, while offering fine-grained creative controls like localized edits, lighting and focus adjustments, camera transformations, and flexible aspect ratios. It’s ideal for rapid design, concept previews, product visualization, and everyday image generation workflows.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "completion_tokens",
          "unit": "million_tokens",
          "cost_usd": 12
        },
        {
          "billable": "input_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 2
        },
        {
          "billable": "output_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 120
        },
        {
          "billable": "prompt_tokens",
          "unit": "million_tokens",
          "cost_usd": 2
        },
        {
          "billable": "web_search_requests",
          "unit": "request",
          "cost_usd": 0.014
        }
      ],
      "schema": {
        "additionalProperties": false,
        "properties": {
          "aspect_ratio": {
            "anyOf": [
              {
                "enum": [
                  "16:9",
                  "9:16",
                  "1:1",
                  "4:3",
                  "3:4",
                  "3:2",
                  "2:3",
                  "21:9",
                  "4:5",
                  "5:4"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": null,
            "description": "Aspect ratio, or auto when supported by the model. Mutually exclusive with size.",
            "x-evidence": "strong"
          },
          "async": {
            "default": false,
            "type": "boolean"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "imageSize": {
                "default": "1K",
                "deprecated": true,
                "description": "Deprecated alias for canonical resolution; requires uppercase K",
                "enum": [
                  "1K",
                  "2K",
                  "4K"
                ],
                "type": "string",
                "x-doc": "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/models/gemini/3-pro-image",
                "x-providers": {
                  "edit": {
                    "to": [
                      "imageSize"
                    ]
                  },
                  "generate": {
                    "to": [
                      "imageSize"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "edit",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "maxItems": 14,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": 1,
            "description": "Number of images to generate.",
            "minimum": 1,
            "type": [
              "integer",
              "null"
            ],
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "resolution": {
            "anyOf": [
              {
                "enum": [
                  "1K",
                  "2K",
                  "4K"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              }
            ],
            "description": "Output image resolution tier. May be used with aspect_ratio; not exposed with exact size on the same implement.",
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "gpt-image-2",
      "name": "GPT Image 2",
      "description": "GPT-image-2 is OpenAI's latest cutting-edge image generation model. Key value adds include better performance, quality, editing controls, and face preservation.\n(Currently the model's image generation time may be >5 minutes; it is recommended to set the client timeout to ≥10 minutes.)\nThe model supports high input_fidelity and adding/removing one aspect of the image while retaining others. This model includes improvements in aspect ratio, resolution, and editing capabilities.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "cached_tokens",
          "unit": "million_tokens",
          "cost_usd": 1.25
        },
        {
          "billable": "completion_tokens",
          "unit": "million_tokens",
          "cost_usd": 10
        },
        {
          "billable": "input_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 8
        },
        {
          "billable": "output_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 30
        },
        {
          "billable": "prompt_tokens",
          "unit": "million_tokens",
          "cost_usd": 5
        },
        {
          "billable": "web_search_requests",
          "unit": "request",
          "cost_usd": 0.025
        }
      ],
      "schema": {
        "additionalProperties": false,
        "allOf": [
          {
            "if": {
              "not": {
                "anyOf": [
                  {
                    "required": [
                      "image"
                    ]
                  },
                  {
                    "properties": {
                      "images": {
                        "minItems": 1,
                        "type": "array"
                      }
                    },
                    "required": [
                      "images"
                    ]
                  }
                ]
              }
            },
            "then": {
              "properties": {
                "prompt": {
                  "maxLength": 32000
                }
              }
            }
          },
          {
            "if": {
              "required": [
                "mask"
              ]
            },
            "then": {
              "anyOf": [
                {
                  "required": [
                    "image"
                  ]
                },
                {
                  "properties": {
                    "images": {
                      "minItems": 1,
                      "type": "array"
                    }
                  },
                  "required": [
                    "images"
                  ]
                }
              ]
            }
          },
          {
            "not": {
              "properties": {
                "extra": {
                  "properties": {
                    "background": {
                      "const": "transparent"
                    }
                  },
                  "required": [
                    "background"
                  ],
                  "type": "object"
                },
                "output_format": {
                  "not": {
                    "anyOf": [
                      {
                        "const": "png"
                      }
                    ]
                  }
                }
              },
              "required": [
                "extra",
                "output_format"
              ]
            }
          },
          {
            "not": {
              "properties": {
                "extra": {
                  "required": [
                    "output_compression"
                  ],
                  "type": "object"
                },
                "output_format": {
                  "not": {
                    "anyOf": [
                      {
                        "const": "jpeg"
                      }
                    ]
                  }
                }
              },
              "required": [
                "extra"
              ]
            }
          },
          {
            "if": {
              "anyOf": [
                {
                  "required": [
                    "image"
                  ]
                },
                {
                  "properties": {
                    "images": {
                      "minItems": 1,
                      "type": "array"
                    }
                  },
                  "required": [
                    "images"
                  ]
                }
              ]
            },
            "then": {
              "properties": {
                "size": {
                  "anyOf": [
                    {
                      "const": "auto"
                    },
                    {
                      "const": "1024x1024"
                    },
                    {
                      "const": "1536x1024"
                    },
                    {
                      "const": "1024x1536"
                    },
                    {
                      "const": null
                    }
                  ]
                }
              }
            }
          }
        ],
        "properties": {
          "async": {
            "default": false,
            "type": "boolean"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "background": {
                "default": "auto",
                "description": "Background transparency. For this model configuration, transparent requires output_format=png; auto lets the model decide.",
                "enum": [
                  "transparent",
                  "opaque",
                  "auto"
                ],
                "type": "string",
                "x-doc": "https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/dall-e#transparency",
                "x-providers": {
                  "edit": {
                    "to": [
                      "background"
                    ]
                  },
                  "generate": {
                    "to": [
                      "background"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "output_compression": {
                "default": 100,
                "description": "Output compression level (0-100 percent). For this model configuration, it is only valid with output_format=jpeg.",
                "maximum": 100,
                "minimum": 0,
                "type": "integer",
                "x-doc": "https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/dall-e#compression",
                "x-providers": {
                  "edit": {
                    "to": [
                      "output_compression"
                    ]
                  },
                  "generate": {
                    "to": [
                      "output_compression"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "quality": {
                "description": "Output quality. high/medium/low for GPT image; hd/standard for dall-e-3; dall-e-2 only standard; auto = automatic",
                "enum": [
                  "low",
                  "medium",
                  "high"
                ],
                "type": "string",
                "x-doc": "https://developers.openai.com/api/reference/resources/images/methods/generate",
                "x-providers": {
                  "edit": {
                    "to": [
                      "quality"
                    ]
                  },
                  "generate": {
                    "to": [
                      "quality"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "user": {
                "description": "Unique end-user identifier, helps OpenAI monitor abuse",
                "type": "string",
                "x-doc": "https://developers.openai.com/api/reference/resources/images/methods/generate",
                "x-providers": {
                  "edit": {
                    "to": [
                      "user"
                    ]
                  },
                  "generate": {
                    "to": [
                      "user"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "maxItems": 16,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "mask": {
            "description": "Edit mask indicating the region to modify (used with image for /v1/images/edits).",
            "minLength": 1,
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "type": "string",
            "x-capability": "supports_edit",
            "x-evidence": "weak",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": 1,
            "description": "Number of images to generate.",
            "maximum": 10,
            "minimum": 1,
            "type": [
              "integer",
              "null"
            ],
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "output_format": {
            "anyOf": [
              {
                "const": "png"
              },
              {
                "const": "jpeg"
              },
              {
                "const": null
              }
            ],
            "default": "png",
            "description": "Output image format.",
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "size": {
            "anyOf": [
              {
                "const": "auto",
                "type": "string",
                "x-sizing": {
                  "kind": "dimensions",
                  "mode": "auto"
                }
              },
              {
                "pattern": "^[1-9][0-9]*x[1-9][0-9]*$",
                "type": "string",
                "x-sizing": {
                  "constraints": {
                    "aspectRatio": {
                      "maximum": "3:1",
                      "minimum": "1:3"
                    },
                    "height": {
                      "maximum": 3840,
                      "multipleOf": 16
                    },
                    "pixels": {
                      "maximum": 8294400,
                      "minimum": 655360
                    },
                    "width": {
                      "maximum": 3840,
                      "multipleOf": 16
                    }
                  },
                  "kind": "dimensions",
                  "mode": "custom"
                }
              },
              {
                "type": "null"
              }
            ],
            "description": "Image size in {width}x{height} format, or auto for model-selected size. Mutually exclusive with aspect_ratio (the vendor edge picks one at runtime).",
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "doubao-seedream-5-0-pro-260628",
      "name": "Doubao Seedream 5.0 Pro 260628",
      "description": "Seedream-5.0-pro is the latest image-creation model released by ByteDance. The model advances image creation to a new stage of controllable production. The main highlights of this update are more controllable editing, more production-ready generation, and more natural results.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "image_generation",
          "unit": "image",
          "cost_usd": 0.0471
        },
        {
          "billable": "image_generation",
          "unit": "image",
          "cost_usd": 0.0942
        },
        {
          "billable": "image_input",
          "unit": "image",
          "cost_usd": 0.00286
        }
      ],
      "schema": {
        "additionalProperties": false,
        "allOf": [
          {
            "not": {
              "allOf": [
                {
                  "required": [
                    "model"
                  ]
                },
                {
                  "not": {
                    "properties": {
                      "extra": {
                        "properties": {
                          "layer_decomposition": {
                            "const": true
                          }
                        },
                        "required": [
                          "layer_decomposition"
                        ],
                        "type": "object"
                      }
                    },
                    "required": [
                      "extra"
                    ]
                  }
                },
                {
                  "not": {
                    "required": [
                      "prompt"
                    ]
                  }
                }
              ]
            }
          },
          {
            "not": {
              "allOf": [
                {
                  "required": [
                    "model"
                  ]
                },
                {
                  "properties": {
                    "extra": {
                      "properties": {
                        "layer_decomposition": {
                          "const": true
                        }
                      },
                      "required": [
                        "layer_decomposition"
                      ],
                      "type": "object"
                    }
                  },
                  "required": [
                    "extra"
                  ]
                },
                {
                  "not": {
                    "anyOf": [
                      {
                        "properties": {
                          "images": {
                            "maxItems": 1,
                            "minItems": 1,
                            "type": "array"
                          }
                        },
                        "required": [
                          "images"
                        ]
                      },
                      {
                        "not": {
                          "required": [
                            "images"
                          ]
                        },
                        "required": [
                          "image"
                        ]
                      }
                    ]
                  }
                }
              ]
            }
          },
          {
            "not": {
              "allOf": [
                {
                  "required": [
                    "model"
                  ]
                },
                {
                  "properties": {
                    "extra": {
                      "properties": {
                        "background": {
                          "const": "transparent"
                        }
                      },
                      "required": [
                        "background"
                      ],
                      "type": "object"
                    }
                  },
                  "required": [
                    "extra"
                  ]
                },
                {
                  "not": {
                    "anyOf": [
                      {
                        "properties": {
                          "images": {
                            "maxItems": 1,
                            "minItems": 1,
                            "type": "array"
                          }
                        },
                        "required": [
                          "images"
                        ]
                      },
                      {
                        "not": {
                          "required": [
                            "images"
                          ]
                        },
                        "required": [
                          "image"
                        ]
                      }
                    ]
                  }
                }
              ]
            }
          },
          {
            "not": {
              "allOf": [
                {
                  "required": [
                    "model"
                  ]
                },
                {
                  "properties": {
                    "extra": {
                      "properties": {
                        "background": {
                          "const": "transparent"
                        }
                      },
                      "required": [
                        "background"
                      ],
                      "type": "object"
                    }
                  },
                  "required": [
                    "extra"
                  ]
                },
                {
                  "properties": {
                    "output_format": {
                      "const": "jpeg"
                    }
                  },
                  "required": [
                    "output_format"
                  ]
                }
              ]
            }
          },
          {
            "not": {
              "allOf": [
                {
                  "required": [
                    "model"
                  ]
                },
                {
                  "properties": {
                    "extra": {
                      "properties": {
                        "layer_decomposition": {
                          "const": true
                        }
                      },
                      "required": [
                        "layer_decomposition"
                      ],
                      "type": "object"
                    }
                  },
                  "required": [
                    "extra"
                  ]
                },
                {
                  "properties": {
                    "size": {
                      "not": {
                        "anyOf": [
                          {
                            "const": "1K"
                          },
                          {
                            "const": "1.5K"
                          },
                          {
                            "const": "2K"
                          },
                          {
                            "const": "auto"
                          }
                        ]
                      }
                    }
                  },
                  "required": [
                    "size"
                  ]
                }
              ]
            }
          },
          {
            "not": {
              "allOf": [
                {
                  "required": [
                    "model"
                  ]
                },
                {
                  "not": {
                    "properties": {
                      "extra": {
                        "properties": {
                          "layer_decomposition": {
                            "const": true
                          }
                        },
                        "required": [
                          "layer_decomposition"
                        ],
                        "type": "object"
                      }
                    },
                    "required": [
                      "extra"
                    ]
                  }
                },
                {
                  "properties": {
                    "size": {
                      "const": "auto"
                    }
                  },
                  "required": [
                    "size"
                  ]
                }
              ]
            }
          }
        ],
        "anyOf": [
          {
            "required": [
              "prompt"
            ]
          },
          {
            "properties": {
              "extra": {
                "properties": {
                  "layer_decomposition": {
                    "const": true
                  }
                },
                "required": [
                  "layer_decomposition"
                ],
                "type": "object"
              }
            },
            "required": [
              "extra"
            ]
          },
          {
            "not": {
              "required": [
                "model"
              ]
            }
          }
        ],
        "properties": {
          "async": {
            "default": false,
            "type": "boolean"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "background": {
                "default": "opaque",
                "enum": [
                  "opaque",
                  "transparent"
                ],
                "type": "string"
              },
              "layer_decomposition": {
                "default": false,
                "type": "boolean"
              },
              "optimize_prompt_options": {
                "additionalProperties": false,
                "description": "Prompt-optimization config; sub-property mode (string, default standard, enum standard/fast; fast unsupported on 5.0lite/4.5)",
                "properties": {
                  "mode": {
                    "default": "standard",
                    "enum": [
                      "standard",
                      "fast"
                    ],
                    "type": "string"
                  }
                },
                "type": "object",
                "x-doc": "https://www.volcengine.com/docs/82379/1541523",
                "x-providers": {
                  "generate": {
                    "to": [
                      "optimize_prompt_options"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "watermark": {
                "default": true,
                "description": "Bottom-right 'AI generated' watermark; false to omit",
                "type": "boolean",
                "x-doc": "https://www.volcengine.com/docs/82379/1541523",
                "x-providers": {
                  "generate": {
                    "to": [
                      "watermark"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              }
            },
            "type": "object",
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "maxItems": 10,
            "type": "array",
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": 1,
            "description": "Number of images to generate.",
            "maximum": 1,
            "minimum": 1,
            "type": "integer",
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "output_format": {
            "anyOf": [
              {
                "const": "png"
              },
              {
                "const": "jpeg"
              }
            ],
            "description": "Output image format.",
            "type": "string",
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "response_format": {
            "default": "url",
            "description": "Preferred response format. url=download proxy via content_url; b64_json=inline for small images.",
            "enum": [
              "url",
              "b64_json"
            ],
            "type": "string",
            "x-evidence": "strong"
          },
          "size": {
            "anyOf": [
              {
                "const": "auto",
                "type": "string",
                "x-sizing": {
                  "kind": "dimensions",
                  "mode": "auto"
                }
              },
              {
                "enum": [
                  "1K",
                  "1.5K",
                  "2K"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              },
              {
                "pattern": "^[1-9][0-9]*x[1-9][0-9]*$",
                "type": "string",
                "x-sizing": {
                  "constraints": {
                    "aspectRatio": {
                      "maximum": "16:1",
                      "minimum": "1:16"
                    },
                    "pixels": {
                      "maximum": 4624220,
                      "minimum": 921600
                    }
                  },
                  "kind": "dimensions",
                  "mode": "custom"
                }
              },
              {
                "type": "null"
              }
            ],
            "description": "Image size in {width}x{height} format, or a resolution tier (e.g. 2K) kept for compatibility. Mutually exclusive with aspect_ratio (the vendor edge picks one at runtime).",
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model"
        ],
        "type": "object"
      }
    },
    {
      "id": "qwen-image-2.0",
      "name": "Qwen Image 2.0",
      "description": "The Qwen-Image-2.0 series accelerated models integrate image generation and image editing; they offer more professional text rendering with support for 1k-token instructions, finer realistic textures and delicate portrayal of photorealistic scenes, and stronger semantic adherence. The accelerated version effectively achieves an optimal balance between model quality and performance.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.0282
        }
      ],
      "schema": {
        "additionalProperties": false,
        "properties": {
          "async": {
            "default": false,
            "type": "boolean"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "prompt_extend": {
                "default": true,
                "description": "Smart prompt rewriting; effective only in image-editing mode; optimizes the positive prompt only and leaves the negative unchanged (under parameters)",
                "type": "boolean",
                "x-doc": "https://help.aliyun.com/zh/model-studio/wan-image-generation-api-reference",
                "x-providers": {
                  "generate": {
                    "to": [
                      "prompt_extend"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "watermark": {
                "default": false,
                "description": "Whether to add a watermark, bottom-right text 'AI generated' (under parameters)",
                "type": "boolean",
                "x-doc": "https://help.aliyun.com/zh/model-studio/wan-image-generation-api-reference",
                "x-providers": {
                  "generate": {
                    "to": [
                      "watermark"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "maxItems": 3,
            "minItems": 1,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": 1,
            "description": "Number of images to generate.",
            "maximum": 6,
            "minimum": 1,
            "type": [
              "integer",
              "null"
            ],
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "negative_prompt": {
            "description": "Negative prompt.",
            "type": [
              "string",
              "null"
            ],
            "x-capability": "supports_negative_prompt",
            "x-evidence": "strong"
          },
          "output_format": {
            "default": "png",
            "description": "Output image format.",
            "enum": [
              "png",
              "jpeg",
              "webp",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "response_format": {
            "default": "url",
            "description": "Preferred response format. url=download proxy via content_url; b64_json=inline for small images.",
            "enum": [
              "url",
              "b64_json",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "seed": {
            "description": "Random seed for reproducibility.",
            "maximum": 2147483647,
            "minimum": 0,
            "type": [
              "integer",
              "null"
            ],
            "x-evidence": "strong"
          },
          "size": {
            "anyOf": [
              {
                "pattern": "^[1-9][0-9]*x[1-9][0-9]*$",
                "type": "string",
                "x-sizing": {
                  "constraints": {
                    "pixels": {
                      "maximum": 4194304,
                      "minimum": 262144
                    }
                  },
                  "kind": "dimensions",
                  "mode": "custom"
                }
              },
              {
                "type": "null"
              }
            ],
            "description": "Image size in {width}x{height} format, or auto for model-selected size. Mutually exclusive with aspect_ratio (the vendor edge picks one at runtime).",
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "qwen-image-2.0-pro",
      "name": "Qwen Image 2.0 Pro",
      "description": "The Qwen-Image-2.0 full-powered models achieve the integration of image generation and image editing; they offer more professional text rendering with support for 1k-token instructions, more refined photorealistic textures and delicate depiction of realistic scenes, and stronger semantic adherence. The full-powered version delivers the strongest text rendering capability and realism in the 2.0 series.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.0704
        }
      ],
      "schema": {
        "additionalProperties": false,
        "properties": {
          "async": {
            "default": false,
            "type": "boolean"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "prompt_extend": {
                "default": true,
                "description": "Smart prompt rewriting; effective only in image-editing mode; optimizes the positive prompt only and leaves the negative unchanged (under parameters)",
                "type": "boolean",
                "x-doc": "https://help.aliyun.com/zh/model-studio/wan-image-generation-api-reference",
                "x-providers": {
                  "generate": {
                    "to": [
                      "prompt_extend"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "watermark": {
                "default": false,
                "description": "Whether to add a watermark, bottom-right text 'AI generated' (under parameters)",
                "type": "boolean",
                "x-doc": "https://help.aliyun.com/zh/model-studio/wan-image-generation-api-reference",
                "x-providers": {
                  "generate": {
                    "to": [
                      "watermark"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "maxItems": 3,
            "minItems": 1,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": 1,
            "description": "Number of images to generate.",
            "maximum": 6,
            "minimum": 1,
            "type": [
              "integer",
              "null"
            ],
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "negative_prompt": {
            "description": "Negative prompt.",
            "type": [
              "string",
              "null"
            ],
            "x-capability": "supports_negative_prompt",
            "x-evidence": "strong"
          },
          "output_format": {
            "default": "png",
            "description": "Output image format.",
            "enum": [
              "png",
              "jpeg",
              "webp",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "response_format": {
            "default": "url",
            "description": "Preferred response format. url=download proxy via content_url; b64_json=inline for small images.",
            "enum": [
              "url",
              "b64_json",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "seed": {
            "description": "Random seed for reproducibility.",
            "maximum": 2147483647,
            "minimum": 0,
            "type": [
              "integer",
              "null"
            ],
            "x-evidence": "strong"
          },
          "size": {
            "anyOf": [
              {
                "pattern": "^[1-9][0-9]*x[1-9][0-9]*$",
                "type": "string",
                "x-sizing": {
                  "constraints": {
                    "pixels": {
                      "maximum": 4194304,
                      "minimum": 262144
                    }
                  },
                  "kind": "dimensions",
                  "mode": "custom"
                }
              },
              {
                "type": "null"
              }
            ],
            "description": "Image size in {width}x{height} format, or auto for model-selected size. Mutually exclusive with aspect_ratio (the vendor edge picks one at runtime).",
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "glm-image",
      "name": "GLM Image",
      "description": "GLM-Image is Zhipu AI's new flagship image generation model. The model is trained entirely on domestic chips and adopts an original hybrid architecture combining \"autoregressive + diffusion decoder,\" balancing global instruction understanding with local detail depiction. It overcomes generation challenges in knowledge-intensive scenarios such as posters, PPTs, and popular science illustrations. This represents an important exploration towards the new generation of \"cognitive generation\" technology paradigms exemplified by Nano Banana Pro.",
      "inputModalities": [
        "text"
      ],
      "pricingLines": [
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.015
        }
      ],
      "schema": {
        "additionalProperties": false,
        "properties": {
          "async": {
            "default": false,
            "type": "boolean"
          },
          "extra": {
            "additionalProperties": true,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": 1,
            "description": "Number of images to generate.",
            "minimum": 1,
            "type": [
              "integer",
              "null"
            ],
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "maxLength": 1000,
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "size": {
            "anyOf": [
              {
                "pattern": "^[1-9][0-9]*x[1-9][0-9]*$",
                "type": "string",
                "x-sizing": {
                  "constraints": {
                    "height": {
                      "maximum": 2880,
                      "minimum": 512,
                      "multipleOf": 32
                    },
                    "pixels": {
                      "maximum": 4194304
                    },
                    "width": {
                      "maximum": 2880,
                      "minimum": 512,
                      "multipleOf": 32
                    }
                  },
                  "kind": "dimensions",
                  "mode": "custom"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "1280x1280",
            "description": "Image size in {width}x{height} format, or auto for model-selected size. Mutually exclusive with aspect_ratio (the vendor edge picks one at runtime).",
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "wan2.7-image",
      "name": "Wan2.7 Image",
      "description": "Wanxiang 2.7 — image generation and editing: supports text-to-image, text-to-multi-image, image-to-multi-image, image editing, multi-image reference generation, and interactive editing, with stronger performance in text rendering, subject consistency, and following complex instructions.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.0282
        }
      ],
      "schema": {
        "additionalProperties": false,
        "allOf": [
          {
            "else": {
              "properties": {
                "n": {
                  "maximum": 4,
                  "minimum": 1
                }
              }
            },
            "if": {
              "properties": {
                "extra": {
                  "properties": {
                    "enable_sequential": {
                      "const": true
                    }
                  },
                  "required": [
                    "enable_sequential"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "extra"
              ]
            },
            "then": {
              "properties": {
                "n": {
                  "maximum": 12,
                  "minimum": 1
                }
              }
            }
          },
          {
            "if": {
              "properties": {
                "extra": {
                  "required": [
                    "thinking_mode"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "extra"
              ]
            },
            "then": {
              "not": {
                "anyOf": [
                  {
                    "required": [
                      "image"
                    ]
                  },
                  {
                    "properties": {
                      "images": {
                        "minItems": 1,
                        "type": "array"
                      }
                    },
                    "required": [
                      "images"
                    ]
                  },
                  {
                    "properties": {
                      "extra": {
                        "properties": {
                          "enable_sequential": {
                            "const": true
                          }
                        },
                        "required": [
                          "enable_sequential"
                        ],
                        "type": "object"
                      }
                    },
                    "required": [
                      "extra"
                    ]
                  }
                ]
              }
            }
          },
          {
            "not": {
              "allOf": [
                {
                  "properties": {
                    "extra": {
                      "required": [
                        "color_palette"
                      ],
                      "type": "object"
                    }
                  },
                  "required": [
                    "extra"
                  ]
                },
                {
                  "properties": {
                    "extra": {
                      "properties": {
                        "enable_sequential": {
                          "const": true
                        }
                      },
                      "required": [
                        "enable_sequential"
                      ],
                      "type": "object"
                    }
                  },
                  "required": [
                    "extra"
                  ]
                }
              ]
            }
          }
        ],
        "properties": {
          "aspect_ratio": {
            "anyOf": [
              {
                "enum": [
                  "16:9",
                  "9:16",
                  "1:1",
                  "4:3",
                  "3:4",
                  "3:2",
                  "2:3",
                  "21:9",
                  "9:21"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "description": "Aspect ratio, or auto when supported by the model. Mutually exclusive with size.",
            "x-evidence": "strong"
          },
          "async": {
            "default": false,
            "type": "boolean"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "bbox_list": {
                "description": "Bounding boxes grouped by input image; at most two boxes per image and exactly four integer coordinates per box. The provider checks correspondence with input images.",
                "items": {
                  "items": {
                    "items": {
                      "type": "integer"
                    },
                    "maxItems": 4,
                    "minItems": 4,
                    "type": "array"
                  },
                  "maxItems": 2,
                  "type": "array"
                },
                "type": "array",
                "x-providers": {
                  "generate": {
                    "to": [
                      "bbox_list"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "color_palette": {
                "description": "3-10 colors, each with a six-digit #RRGGBB hex value and a percentage string with two decimal places. The provider checks that ratios sum to 100.00%. Unavailable in sequential mode.",
                "items": {
                  "additionalProperties": false,
                  "properties": {
                    "hex": {
                      "pattern": "^#[0-9A-Fa-f]{6}$",
                      "type": "string"
                    },
                    "ratio": {
                      "pattern": "^(?:100\\.00|(?:[0-9]|[1-9][0-9])\\.[0-9]{2})%$",
                      "type": "string"
                    }
                  },
                  "required": [
                    "hex",
                    "ratio"
                  ],
                  "type": "object"
                },
                "maxItems": 10,
                "minItems": 3,
                "type": "array",
                "x-providers": {
                  "generate": {
                    "to": [
                      "color_palette"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "enable_sequential": {
                "default": false,
                "description": "Generate a sequence of images. When true, n is the maximum image count (1-12), not an exact count.",
                "type": "boolean",
                "x-providers": {
                  "generate": {
                    "to": [
                      "enable_sequential"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "thinking_mode": {
                "default": true,
                "description": "Enable prompt thinking. Platform policy permits this explicit field only without input images and with sequential generation disabled.",
                "type": "boolean",
                "x-providers": {
                  "generate": {
                    "to": [
                      "thinking_mode"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "watermark": {
                "default": false,
                "description": "Whether to add a watermark, bottom-right text 'AI generated' (under parameters)",
                "type": "boolean",
                "x-doc": "https://help.aliyun.com/zh/model-studio/wan-image-generation-api-reference",
                "x-providers": {
                  "generate": {
                    "to": [
                      "watermark"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "maxItems": 9,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": null,
            "description": "Number of images to generate.",
            "maximum": 12,
            "minimum": 1,
            "type": [
              "integer",
              "null"
            ],
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "output_format": {
            "default": "png",
            "description": "Output image format.",
            "enum": [
              "png",
              "jpeg",
              "webp",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "response_format": {
            "default": "url",
            "description": "Preferred response format. url=download proxy via content_url; b64_json=inline for small images.",
            "enum": [
              "url",
              "b64_json",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "seed": {
            "description": "Random seed for reproducibility.",
            "maximum": 2147483647,
            "minimum": 0,
            "type": [
              "integer",
              "null"
            ],
            "x-evidence": "strong"
          },
          "size": {
            "anyOf": [
              {
                "enum": [
                  "1K",
                  "2K"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              },
              {
                "pattern": "^[1-9][0-9]*x[1-9][0-9]*$",
                "type": "string",
                "x-sizing": {
                  "constraints": {
                    "aspectRatio": {
                      "maximum": "8:1",
                      "minimum": "1:8"
                    },
                    "pixels": {
                      "maximum": 4194304,
                      "minimum": 589824
                    }
                  },
                  "kind": "dimensions",
                  "mode": "custom"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": null,
            "description": "Image size in {width}x{height} format, or a resolution tier (e.g. 2K) kept for compatibility. Mutually exclusive with aspect_ratio (the vendor edge picks one at runtime).",
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "wan2.7-image-pro",
      "name": "Wan2.7 Image Pro",
      "description": "Wanxiang 2.7 — image generation and editing: supports text-to-image, text-to-multi-image, image-to-multi-image, image editing, multi-image reference generation, and interactive editing, with stronger performance in text rendering, subject consistency, and following complex instructions.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "generate",
          "unit": "image",
          "cost_usd": 0.0704
        }
      ],
      "schema": {
        "additionalProperties": false,
        "allOf": [
          {
            "else": {
              "properties": {
                "n": {
                  "maximum": 4,
                  "minimum": 1
                }
              }
            },
            "if": {
              "properties": {
                "extra": {
                  "properties": {
                    "enable_sequential": {
                      "const": true
                    }
                  },
                  "required": [
                    "enable_sequential"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "extra"
              ]
            },
            "then": {
              "properties": {
                "n": {
                  "maximum": 12,
                  "minimum": 1
                }
              }
            }
          },
          {
            "if": {
              "properties": {
                "extra": {
                  "required": [
                    "thinking_mode"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "extra"
              ]
            },
            "then": {
              "not": {
                "anyOf": [
                  {
                    "required": [
                      "image"
                    ]
                  },
                  {
                    "properties": {
                      "images": {
                        "minItems": 1,
                        "type": "array"
                      }
                    },
                    "required": [
                      "images"
                    ]
                  },
                  {
                    "properties": {
                      "extra": {
                        "properties": {
                          "enable_sequential": {
                            "const": true
                          }
                        },
                        "required": [
                          "enable_sequential"
                        ],
                        "type": "object"
                      }
                    },
                    "required": [
                      "extra"
                    ]
                  }
                ]
              }
            }
          },
          {
            "not": {
              "allOf": [
                {
                  "properties": {
                    "extra": {
                      "required": [
                        "color_palette"
                      ],
                      "type": "object"
                    }
                  },
                  "required": [
                    "extra"
                  ]
                },
                {
                  "properties": {
                    "extra": {
                      "properties": {
                        "enable_sequential": {
                          "const": true
                        }
                      },
                      "required": [
                        "enable_sequential"
                      ],
                      "type": "object"
                    }
                  },
                  "required": [
                    "extra"
                  ]
                }
              ]
            }
          },
          {
            "if": {
              "properties": {
                "size": {
                  "const": "4K"
                }
              },
              "required": [
                "size"
              ]
            },
            "then": {
              "not": {
                "anyOf": [
                  {
                    "required": [
                      "image"
                    ]
                  },
                  {
                    "properties": {
                      "images": {
                        "minItems": 1,
                        "type": "array"
                      }
                    },
                    "required": [
                      "images"
                    ]
                  },
                  {
                    "properties": {
                      "extra": {
                        "properties": {
                          "enable_sequential": {
                            "const": true
                          }
                        },
                        "required": [
                          "enable_sequential"
                        ],
                        "type": "object"
                      }
                    },
                    "required": [
                      "extra"
                    ]
                  }
                ]
              }
            }
          }
        ],
        "properties": {
          "aspect_ratio": {
            "anyOf": [
              {
                "enum": [
                  "16:9",
                  "9:16",
                  "1:1",
                  "4:3",
                  "3:4",
                  "3:2",
                  "2:3",
                  "21:9",
                  "9:21"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "description": "Aspect ratio, or auto when supported by the model. Mutually exclusive with size.",
            "x-evidence": "strong"
          },
          "async": {
            "default": false,
            "type": "boolean"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "bbox_list": {
                "description": "Bounding boxes grouped by input image; at most two boxes per image and exactly four integer coordinates per box. The provider checks correspondence with input images.",
                "items": {
                  "items": {
                    "items": {
                      "type": "integer"
                    },
                    "maxItems": 4,
                    "minItems": 4,
                    "type": "array"
                  },
                  "maxItems": 2,
                  "type": "array"
                },
                "type": "array",
                "x-providers": {
                  "generate": {
                    "to": [
                      "bbox_list"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "color_palette": {
                "description": "3-10 colors, each with a six-digit #RRGGBB hex value and a percentage string with two decimal places. The provider checks that ratios sum to 100.00%. Unavailable in sequential mode.",
                "items": {
                  "additionalProperties": false,
                  "properties": {
                    "hex": {
                      "pattern": "^#[0-9A-Fa-f]{6}$",
                      "type": "string"
                    },
                    "ratio": {
                      "pattern": "^(?:100\\.00|(?:[0-9]|[1-9][0-9])\\.[0-9]{2})%$",
                      "type": "string"
                    }
                  },
                  "required": [
                    "hex",
                    "ratio"
                  ],
                  "type": "object"
                },
                "maxItems": 10,
                "minItems": 3,
                "type": "array",
                "x-providers": {
                  "generate": {
                    "to": [
                      "color_palette"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "enable_sequential": {
                "default": false,
                "description": "Generate a sequence of images. When true, n is the maximum image count (1-12), not an exact count.",
                "type": "boolean",
                "x-providers": {
                  "generate": {
                    "to": [
                      "enable_sequential"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "thinking_mode": {
                "default": true,
                "description": "Enable prompt thinking. Platform policy permits this explicit field only without input images and with sequential generation disabled.",
                "type": "boolean",
                "x-providers": {
                  "generate": {
                    "to": [
                      "thinking_mode"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "watermark": {
                "default": false,
                "description": "Whether to add a watermark, bottom-right text 'AI generated' (under parameters)",
                "type": "boolean",
                "x-doc": "https://help.aliyun.com/zh/model-studio/wan-image-generation-api-reference",
                "x-providers": {
                  "generate": {
                    "to": [
                      "watermark"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "maxItems": 9,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": null,
            "description": "Number of images to generate.",
            "maximum": 12,
            "minimum": 1,
            "type": [
              "integer",
              "null"
            ],
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "output_format": {
            "default": "png",
            "description": "Output image format.",
            "enum": [
              "png",
              "jpeg",
              "webp",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "response_format": {
            "default": "url",
            "description": "Preferred response format. url=download proxy via content_url; b64_json=inline for small images.",
            "enum": [
              "url",
              "b64_json",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "seed": {
            "description": "Random seed for reproducibility.",
            "maximum": 2147483647,
            "minimum": 0,
            "type": [
              "integer",
              "null"
            ],
            "x-evidence": "strong"
          },
          "size": {
            "anyOf": [
              {
                "enum": [
                  "1K",
                  "2K",
                  "4K"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              },
              {
                "pattern": "^[1-9][0-9]*x[1-9][0-9]*$",
                "type": "string",
                "x-sizing": {
                  "constraints": {
                    "aspectRatio": {
                      "maximum": "8:1",
                      "minimum": "1:8"
                    },
                    "pixels": {
                      "maximum": 16777216,
                      "minimum": 589824
                    }
                  },
                  "kind": "dimensions",
                  "mode": "custom"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": null,
            "description": "Image size in {width}x{height} format, or a resolution tier (e.g. 2K) kept for compatibility. Mutually exclusive with aspect_ratio (the vendor edge picks one at runtime).",
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "gpt-image-1.5",
      "name": "GPT Image 1.5",
      "description": "GPT Image 1.5 is a new image generation model powered by OpenAI’s flagship visual capabilities, comprehensively upgraded for high-quality creative and production workflows. It delivers significant improvements in instruction understanding, fine-grained image editing, and detail preservation, while achieving up to 4× faster generation compared to previous versions — reducing latency without compromising quality.\n\nGPT Image 1.5 is well suited for image generation, precise visual editing, and professional content creation, balancing performance with efficiency.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "completion_tokens",
          "unit": "million_tokens",
          "cost_usd": 10
        },
        {
          "billable": "input_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 8
        },
        {
          "billable": "output_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 32
        },
        {
          "billable": "prompt_tokens",
          "unit": "million_tokens",
          "cost_usd": 5
        },
        {
          "billable": "web_search_requests",
          "unit": "request",
          "cost_usd": 0.025
        }
      ],
      "schema": {
        "additionalProperties": false,
        "allOf": [
          {
            "not": {
              "properties": {
                "extra": {
                  "properties": {
                    "background": {
                      "const": "transparent"
                    }
                  },
                  "required": [
                    "background"
                  ],
                  "type": "object"
                },
                "output_format": {
                  "not": {
                    "anyOf": [
                      {
                        "const": "png"
                      },
                      {
                        "const": "webp"
                      },
                      {
                        "const": null
                      }
                    ]
                  }
                }
              },
              "required": [
                "extra",
                "output_format"
              ]
            }
          },
          {
            "not": {
              "properties": {
                "extra": {
                  "required": [
                    "output_compression"
                  ],
                  "type": "object"
                },
                "output_format": {
                  "not": {
                    "anyOf": [
                      {
                        "const": "jpeg"
                      },
                      {
                        "const": "webp"
                      },
                      {
                        "const": null
                      }
                    ]
                  }
                }
              },
              "required": [
                "extra",
                "output_format"
              ]
            }
          }
        ],
        "properties": {
          "async": {
            "default": false,
            "type": "boolean"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "background": {
                "default": "auto",
                "description": "Background transparency, GPT image only. transparent requires png/webp; auto = model decides",
                "enum": [
                  "transparent",
                  "opaque",
                  "auto"
                ],
                "type": "string",
                "x-doc": "https://developers.openai.com/api/reference/resources/images/methods/generate",
                "x-providers": {
                  "edit": {
                    "to": [
                      "background"
                    ]
                  },
                  "generate": {
                    "to": [
                      "background"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "input_fidelity": {
                "description": "Fidelity to the input reference image (edit endpoint); default not stated in docs",
                "enum": [
                  "high",
                  "low"
                ],
                "type": "string",
                "x-doc": "https://developers.openai.com/api/reference/resources/images/methods/edit",
                "x-providers": {
                  "edit": {
                    "to": [
                      "input_fidelity"
                    ]
                  },
                  "generate": {
                    "to": [
                      "input_fidelity"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "moderation": {
                "default": "auto",
                "description": "Content moderation level, GPT image only. low = more permissive, auto = default",
                "enum": [
                  "low",
                  "auto"
                ],
                "type": "string",
                "x-doc": "https://developers.openai.com/api/reference/resources/images/methods/generate",
                "x-providers": {
                  "edit": {
                    "to": [
                      "moderation"
                    ]
                  },
                  "generate": {
                    "to": [
                      "moderation"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "output_compression": {
                "default": 100,
                "description": "Output compression level (0-100 percent), GPT image only, for webp/jpeg",
                "maximum": 100,
                "minimum": 0,
                "type": "integer",
                "x-doc": "https://developers.openai.com/api/reference/resources/images/methods/generate",
                "x-providers": {
                  "edit": {
                    "to": [
                      "output_compression"
                    ]
                  },
                  "generate": {
                    "to": [
                      "output_compression"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "quality": {
                "default": "auto",
                "description": "Output quality. high/medium/low for GPT image; hd/standard for dall-e-3; dall-e-2 only standard; auto = automatic",
                "enum": [
                  "auto",
                  "low",
                  "medium",
                  "high",
                  null
                ],
                "type": "string",
                "x-doc": "https://developers.openai.com/api/reference/resources/images/methods/generate",
                "x-providers": {
                  "edit": {
                    "to": [
                      "quality"
                    ]
                  },
                  "generate": {
                    "to": [
                      "quality"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "user": {
                "description": "Unique end-user identifier, helps OpenAI monitor abuse",
                "type": "string",
                "x-doc": "https://developers.openai.com/api/reference/resources/images/methods/generate",
                "x-providers": {
                  "edit": {
                    "to": [
                      "user"
                    ]
                  },
                  "generate": {
                    "to": [
                      "user"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "mask": {
            "description": "Edit mask indicating the region to modify (used with image for /v1/images/edits).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_edit",
            "x-evidence": "weak",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": 1,
            "description": "Number of images to generate.",
            "maximum": 10,
            "minimum": 1,
            "type": [
              "integer",
              "null"
            ],
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "output_format": {
            "anyOf": [
              {
                "const": "png"
              },
              {
                "const": "jpeg"
              },
              {
                "const": "webp"
              },
              {
                "const": null
              }
            ],
            "default": "png",
            "description": "Output image format.",
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "maxLength": 32000,
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "size": {
            "anyOf": [
              {
                "const": "auto",
                "type": "string",
                "x-sizing": {
                  "kind": "dimensions",
                  "mode": "auto"
                }
              },
              {
                "enum": [
                  "1024x1024",
                  "1024x1536",
                  "1536x1024"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "dimensions",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "description": "Image size in {width}x{height} format, or auto for model-selected size. Mutually exclusive with aspect_ratio (the vendor edge picks one at runtime).",
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "gemini-2.5-flash-image",
      "name": "Gemini 2.5 Flash Image",
      "description": "Gemini 2.5 Flash Image (Nano-Banana) is a state-of-the-art image generation and editing model that enables seamless blending of multiple images into a single composition while maintaining character consistency for rich visual storytelling. It supports precise, targeted image transformations through natural language instructions and leverages built-in world knowledge for both image generation and editing, making it well suited for creative design, content production, advertising, and visual expression workflows.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "cached_tokens",
          "unit": "million_tokens",
          "cost_usd": 0.03
        },
        {
          "billable": "completion_tokens",
          "unit": "million_tokens",
          "cost_usd": 2.499
        },
        {
          "billable": "input_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 0.3
        },
        {
          "billable": "output_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 30
        },
        {
          "billable": "prompt_tokens",
          "unit": "million_tokens",
          "cost_usd": 0.3
        }
      ],
      "schema": {
        "additionalProperties": false,
        "properties": {
          "aspect_ratio": {
            "anyOf": [
              {
                "enum": [
                  "16:9",
                  "9:16",
                  "1:1",
                  "4:3",
                  "3:4",
                  "3:2",
                  "2:3",
                  "21:9",
                  "4:5",
                  "5:4"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": null,
            "description": "Aspect ratio, or auto when supported by the model. Mutually exclusive with size.",
            "x-evidence": "strong"
          },
          "async": {
            "default": false,
            "type": "boolean"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "addWatermark": {
                "default": true,
                "description": "SynthID watermark; must be false to use seed for deterministic output [Unverified: not confirmed on the Gemini side]",
                "type": "boolean",
                "x-doc": "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/image/generate-deterministic-images",
                "x-providers": {
                  "edit": {
                    "to": [
                      "addWatermark"
                    ]
                  },
                  "generate": {
                    "to": [
                      "addWatermark"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "edit",
                "x-vendor-field": true
              },
              "compressionQuality": {
                "default": 75,
                "description": "JPEG compression quality, under outputOptions [Unverified: nesting]",
                "maximum": 100,
                "minimum": 0,
                "type": "integer",
                "x-doc": "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/image/generate-deterministic-images",
                "x-providers": {
                  "edit": {
                    "to": [
                      "compressionQuality"
                    ]
                  },
                  "generate": {
                    "to": [
                      "compressionQuality"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "edit",
                "x-vendor-field": true
              },
              "enhancePrompt": {
                "default": true,
                "description": "Automatic prompt rewriting [Unverified: default on the image side not confirmed]",
                "type": "boolean",
                "x-doc": "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/model-reference/imagen-api",
                "x-providers": {
                  "edit": {
                    "to": [
                      "enhancePrompt"
                    ]
                  },
                  "generate": {
                    "to": [
                      "enhancePrompt"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "edit",
                "x-vendor-field": true
              },
              "includeRaiReason": {
                "default": true,
                "description": "Returns the RAI reason code when blocked [Unverified]",
                "type": "boolean",
                "x-doc": "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/image/generate-deterministic-images",
                "x-providers": {
                  "edit": {
                    "to": [
                      "includeRaiReason"
                    ]
                  },
                  "generate": {
                    "to": [
                      "includeRaiReason"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "edit",
                "x-vendor-field": true
              },
              "includeSafetyAttributes": {
                "default": false,
                "description": "Returns safety attribute scores [Unverified]",
                "type": "boolean",
                "x-doc": "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/image/generate-deterministic-images",
                "x-providers": {
                  "edit": {
                    "to": [
                      "includeSafetyAttributes"
                    ]
                  },
                  "generate": {
                    "to": [
                      "includeSafetyAttributes"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "edit",
                "x-vendor-field": true
              },
              "language": {
                "description": "[Unverified: no explicit language field in the official Imagen parameter table]",
                "x-providers": {
                  "edit": {
                    "to": [
                      "language"
                    ]
                  },
                  "generate": {
                    "to": [
                      "language"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "edit",
                "x-vendor-field": true
              },
              "personGeneration": {
                "default": "allow_adult",
                "deprecated": true,
                "description": "Controls person/face generation; allow_all is restricted in EU/UK/CH/MENA",
                "enum": [
                  "dont_allow",
                  "allow_adult",
                  "allow_all"
                ],
                "type": "string",
                "x-doc": "https://ai.google.dev/gemini-api/docs/imagen",
                "x-providers": {
                  "edit": {
                    "to": [
                      "personGeneration"
                    ]
                  },
                  "generate": {
                    "to": [
                      "personGeneration"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "edit",
                "x-vendor-field": true
              },
              "safetySetting": {
                "default": "block_medium_and_above",
                "description": "Safety filter threshold [Unverified]",
                "enum": [
                  "block_low_and_above",
                  "block_medium_and_above",
                  "block_only_high"
                ],
                "type": "string",
                "x-doc": "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/image/generate-deterministic-images",
                "x-providers": {
                  "edit": {
                    "to": [
                      "safetySetting"
                    ]
                  },
                  "generate": {
                    "to": [
                      "safetySetting"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "edit",
                "x-vendor-field": true
              },
              "sampleImageSize": {
                "description": "[Unverified: no such REST parameter officially; seen only in third-party wrappers; type/default undetermined]",
                "x-providers": {
                  "edit": {
                    "to": [
                      "sampleImageSize"
                    ]
                  },
                  "generate": {
                    "to": [
                      "sampleImageSize"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "edit",
                "x-vendor-field": true
              },
              "storageUri": {
                "description": "Output image GCS path (gs://); returns base64 if omitted [Unverified]",
                "type": "string",
                "x-doc": "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/model-reference/imagen-api",
                "x-providers": {
                  "edit": {
                    "to": [
                      "storageUri"
                    ]
                  },
                  "generate": {
                    "to": [
                      "storageUri"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "edit",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": 1,
            "description": "Number of images to generate.",
            "minimum": 1,
            "type": [
              "integer",
              "null"
            ],
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "negative_prompt": {
            "description": "Negative prompt.",
            "type": [
              "string",
              "null"
            ],
            "x-capability": "supports_negative_prompt",
            "x-evidence": "strong"
          },
          "output_format": {
            "default": "png",
            "description": "Output image format.",
            "enum": [
              "png",
              "jpeg",
              "webp",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "response_format": {
            "default": "url",
            "description": "Preferred response format. url=download proxy via content_url; b64_json=inline for small images.",
            "enum": [
              "url",
              "b64_json",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "seed": {
            "description": "Random seed for reproducibility.",
            "type": [
              "integer",
              "null"
            ],
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "gpt-image-1",
      "name": "GPT Image 1",
      "description": "Azure OpenAI’s gpt-image-1 image generation API offers both text-to-image generation and image-to-image editing with text guidance capabilities.\nBefore using this API, please ensure you have the latest OpenAI package installed by running pip install -U openai.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "completion_tokens",
          "unit": "million_tokens",
          "cost_usd": 40
        },
        {
          "billable": "input_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 10
        },
        {
          "billable": "output_image_tokens",
          "unit": "million_tokens",
          "cost_usd": 40
        },
        {
          "billable": "prompt_tokens",
          "unit": "million_tokens",
          "cost_usd": 5
        },
        {
          "billable": "web_search_requests",
          "unit": "request",
          "cost_usd": 0.025
        }
      ],
      "schema": {
        "additionalProperties": false,
        "allOf": [
          {
            "not": {
              "properties": {
                "extra": {
                  "properties": {
                    "background": {
                      "const": "transparent"
                    }
                  },
                  "required": [
                    "background"
                  ],
                  "type": "object"
                },
                "output_format": {
                  "const": "jpeg"
                }
              },
              "required": [
                "extra",
                "output_format"
              ]
            }
          },
          {
            "not": {
              "not": {
                "properties": {
                  "output_format": {
                    "anyOf": [
                      {
                        "const": "jpeg"
                      }
                    ]
                  }
                },
                "required": [
                  "output_format"
                ]
              },
              "properties": {
                "extra": {
                  "required": [
                    "output_compression"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "extra"
              ]
            }
          },
          {
            "not": {
              "not": {
                "anyOf": [
                  {
                    "required": [
                      "image"
                    ]
                  },
                  {
                    "properties": {
                      "images": {
                        "minItems": 1,
                        "type": "array"
                      }
                    },
                    "required": [
                      "images"
                    ]
                  }
                ]
              },
              "required": [
                "mask"
              ]
            }
          }
        ],
        "properties": {
          "async": {
            "default": false,
            "type": "boolean"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "background": {
                "default": "auto",
                "description": "Background transparency, GPT image only. transparent requires png/webp; auto = model decides",
                "enum": [
                  "auto",
                  "transparent"
                ],
                "type": "string",
                "x-doc": "https://developers.openai.com/api/reference/resources/images/methods/generate",
                "x-providers": {
                  "edit": {
                    "to": [
                      "background"
                    ]
                  },
                  "generate": {
                    "to": [
                      "background"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "output_compression": {
                "description": "Output compression level (0-100 percent), GPT image only, for webp/jpeg",
                "maximum": 100,
                "minimum": 0,
                "type": "integer",
                "x-doc": "https://developers.openai.com/api/reference/resources/images/methods/generate",
                "x-providers": {
                  "edit": {
                    "to": [
                      "output_compression"
                    ]
                  },
                  "generate": {
                    "to": [
                      "output_compression"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "quality": {
                "description": "Output quality. high/medium/low for GPT image; hd/standard for dall-e-3; dall-e-2 only standard; auto = automatic",
                "enum": [
                  "low",
                  "medium",
                  "high"
                ],
                "type": "string",
                "x-doc": "https://developers.openai.com/api/reference/resources/images/methods/generate",
                "x-providers": {
                  "edit": {
                    "to": [
                      "quality"
                    ]
                  },
                  "generate": {
                    "to": [
                      "quality"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "user": {
                "description": "Unique end-user identifier, helps OpenAI monitor abuse",
                "type": "string",
                "x-doc": "https://developers.openai.com/api/reference/resources/images/methods/generate",
                "x-providers": {
                  "edit": {
                    "to": [
                      "user"
                    ]
                  },
                  "generate": {
                    "to": [
                      "user"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "maxItems": 16,
            "minItems": 1,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "mask": {
            "description": "Edit mask indicating the region to modify (used with image for /v1/images/edits).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_edit",
            "x-evidence": "weak",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": 1,
            "description": "Number of images to generate.",
            "maximum": 10,
            "minimum": 1,
            "type": [
              "integer",
              "null"
            ],
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "output_format": {
            "anyOf": [
              {
                "const": "png"
              },
              {
                "const": "jpeg"
              },
              {
                "const": null
              }
            ],
            "default": "png",
            "description": "Output image format.",
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "response_format": {
            "default": "url",
            "description": "Preferred response format. url=download proxy via content_url; b64_json=inline for small images.",
            "enum": [
              "url",
              "b64_json",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "size": {
            "anyOf": [
              {
                "enum": [
                  "1024x1024",
                  "1024x1536",
                  "1536x1024"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "dimensions",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "description": "Image size in {width}x{height} format, or auto for model-selected size. Mutually exclusive with aspect_ratio (the vendor edge picks one at runtime).",
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "doubao-seedream-5-5-261028",
      "name": "Doubao Seedream 5.5 261028",
      "description": "",
      "inputModalities": [],
      "pricingLines": [
        {
          "billable": "image_generation",
          "unit": "image",
          "cost_usd": 0.01912
        },
        {
          "billable": "image_generation",
          "unit": "image",
          "cost_usd": 0.03383
        },
        {
          "billable": "image_generation",
          "unit": "image",
          "cost_usd": 0.07648
        },
        {
          "billable": "image_input",
          "unit": "image",
          "cost_usd": 0.00735
        }
      ],
      "schema": {
        "additionalProperties": false,
        "properties": {
          "async": {
            "default": false,
            "type": "boolean"
          },
          "background": {
            "description": "Background transparency. transparent = RGBA output (png only; jpeg + transparent is rejected upstream), opaque = RGB output, auto = model decides. Allowed values depend on the model.",
            "enum": [
              "auto",
              "transparent",
              "opaque",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "optimize_prompt_options": {
                "additionalProperties": false,
                "description": "Prompt-optimization config; sub-property mode (string, default standard, enum standard/fast; fast unsupported on 5.0lite/4.5)",
                "properties": {
                  "mode": {
                    "default": "standard",
                    "enum": [
                      "standard"
                    ],
                    "type": "string"
                  }
                },
                "type": "object",
                "x-doc": "https://www.volcengine.com/docs/82379/1541523",
                "x-providers": {
                  "generate": {
                    "to": [
                      "optimize_prompt_options"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "sequential_image_generation": {
                "description": "Image-group switch. auto = model decides grouping/count; disabled = single image only. seedream 5.0lite/4.5/4.0 only",
                "enum": [
                  "auto",
                  "disabled"
                ],
                "type": "string",
                "x-doc": "https://www.volcengine.com/docs/82379/1541523",
                "x-providers": {
                  "generate": {
                    "to": [
                      "sequential_image_generation"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "sequential_image_generation_options": {
                "description": "Image-group config (effective when sequential=auto); sub-property max_images (int, default 15, range [1,15]; reference + generated images <= 15)",
                "type": "object",
                "x-doc": "https://www.volcengine.com/docs/82379/1541523",
                "x-providers": {
                  "generate": {
                    "to": [
                      "sequential_image_generation_options"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "stream": {
                "default": false,
                "description": "Streaming output; true returns each image as soon as it is ready. 5.0lite/4.5/4.0 only",
                "type": "boolean",
                "x-doc": "https://www.volcengine.com/docs/82379/1541523",
                "x-providers": {
                  "generate": {
                    "to": [
                      "stream"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "tools": {
                "description": "Model tool invocation; sub-property type (enum web_search). doubao-seedream-5.0-lite only",
                "type": "array",
                "x-doc": "https://www.volcengine.com/docs/82379/1541523",
                "x-providers": {
                  "generate": {
                    "to": [
                      "tools"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "watermark": {
                "default": true,
                "description": "Bottom-right 'AI generated' watermark; false to omit",
                "type": "boolean",
                "x-doc": "https://www.volcengine.com/docs/82379/1541523",
                "x-providers": {
                  "generate": {
                    "to": [
                      "watermark"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              }
            },
            "type": "object",
            "x-evidence": "strong"
          },
          "image": {
            "description": "Source image for image-to-image / editing (URL or base64).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "additionalProperties": false,
                "properties": {
                  "url": {
                    "type": "string"
                  }
                },
                "required": [
                  "url"
                ],
                "type": "object"
              }
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "images": {
            "description": "Source images for multi-image edit / reference. A single image input is coalesced into images[0] (x-coalesce-from bidirectional alias, image==images[0]).",
            "items": {
              "description": "A media input reference. Accepts either a string (an http/https URL, a data URI, or raw base64) or an object of the form {url: ...}.\n",
              "oneOf": [
                {
                  "type": "string"
                },
                {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              ]
            },
            "maxItems": 10,
            "type": "array",
            "x-capability": "supports_multi_image",
            "x-coalesce-from": "image",
            "x-evidence": "strong",
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "n": {
            "default": 1,
            "description": "Number of images to generate.",
            "maximum": 1,
            "minimum": 1,
            "type": "integer",
            "x-capability": "supports_n_gt_1",
            "x-evidence": "strong"
          },
          "output_format": {
            "description": "Output image format.",
            "enum": [
              "png",
              "jpeg"
            ],
            "type": "string",
            "x-evidence": "strong"
          },
          "prompt": {
            "description": "Text prompt describing the image to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "response_format": {
            "default": "url",
            "description": "Preferred response format. url=download proxy via content_url; b64_json=inline for small images.",
            "enum": [
              "url",
              "b64_json"
            ],
            "type": "string",
            "x-evidence": "strong"
          },
          "size": {
            "anyOf": [
              {
                "enum": [
                  "1K",
                  "1.5K",
                  "2K"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              },
              {
                "pattern": "^[1-9][0-9]*x[1-9][0-9]*$",
                "type": "string",
                "x-sizing": {
                  "constraints": {
                    "aspectRatio": {
                      "maximum": "16:1",
                      "minimum": "1:16"
                    },
                    "pixels": {
                      "maximum": 4624220,
                      "minimum": 921600
                    }
                  },
                  "kind": "dimensions",
                  "mode": "custom"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "2048x2048",
            "description": "Image size in {width}x{height} format, or a resolution tier (e.g. 2K) kept for compatibility. Mutually exclusive with aspect_ratio (the vendor edge picks one at runtime).",
            "x-evidence": "strong"
          },
          "webhook_events_filter": {
            "items": {
              "enum": [
                "completed",
                "failed",
                "cancelled"
              ],
              "type": "string"
            },
            "minItems": 1,
            "type": "array",
            "uniqueItems": true
          },
          "webhook_url": {
            "format": "uri",
            "maxLength": 512,
            "type": "string"
          }
        },
        "required": [
          "model"
        ],
        "type": "object"
      }
    }
  ],
  "videoModels": [
    {
      "id": "muse-video-2",
      "name": "Muse Video 2",
      "description": "Muse Video 2 is Meta’s latest video-generation model. It supports generating videos with audio from text prompts and reference images, videos, and audio. It can produce 720p video clips from 4 to 30 seconds long and supports six aspect ratios ranging from 21:9 to 9:16.\n\nIt can keep characters, products, and visual styles consistent with reference materials; continue video clips you provide; bring characters back using reference assets; and edit existing videos, including adjustments to visual style, camera shots, motion, or sound.",
      "inputModalities": [
        "text",
        "image",
        "video",
        "audio"
      ],
      "pricingLines": [
        {
          "billable": "upstream_cost",
          "unit": "usd",
          "cost_usd": 1.1
        }
      ],
      "schema": {
        "additionalProperties": false,
        "properties": {
          "aspect_ratio": {
            "anyOf": [
              {
                "enum": [
                  "16:9",
                  "9:16",
                  "4:3",
                  "3:4",
                  "1:1",
                  "21:9"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "16:9",
            "description": "Output aspect ratio, or adaptive to follow the input image when supported by the model.",
            "x-evidence": "strong"
          },
          "duration": {
            "anyOf": [
              {
                "const": 4
              },
              {
                "const": 5
              },
              {
                "const": 6
              },
              {
                "const": 7
              },
              {
                "const": 8
              },
              {
                "const": 9
              },
              {
                "const": 10
              },
              {
                "const": 11
              },
              {
                "const": 12
              },
              {
                "const": 13
              },
              {
                "const": 14
              },
              {
                "const": 15
              },
              {
                "const": 16
              },
              {
                "const": 17
              },
              {
                "const": 18
              },
              {
                "const": 19
              },
              {
                "const": 20
              },
              {
                "const": 21
              },
              {
                "const": 22
              },
              {
                "const": 23
              },
              {
                "const": 24
              },
              {
                "const": 25
              },
              {
                "const": 26
              },
              {
                "const": 27
              },
              {
                "const": 28
              },
              {
                "const": 29
              },
              {
                "const": 30
              },
              {
                "type": "null"
              }
            ],
            "default": 10,
            "description": "Video duration in seconds.",
            "x-evidence": "strong"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (passthrough escape hatch; equivalent to OpenRouter provider).",
            "properties": {},
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "generate_audio": {
            "default": true,
            "description": "Whether to generate an audio track.",
            "enum": [
              true,
              null
            ],
            "type": [
              "boolean",
              "null"
            ],
            "x-capability": "supports_audio_gen",
            "x-evidence": "strong"
          },
          "input_references": {
            "description": "Guidance media references (image/video/audio) for video generation.",
            "items": {
              "additionalProperties": false,
              "properties": {
                "type": {
                  "enum": [
                    "image_url",
                    "video_url",
                    "audio_url"
                  ],
                  "type": "string"
                },
                "url": {
                  "format": "uri",
                  "type": "string"
                }
              },
              "required": [
                "type",
                "url"
              ],
              "type": "object"
            },
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media": {
              "discriminator": "/type",
              "valuePaths": [
                "/url"
              ],
              "variants": {
                "audio_url": {
                  "kind": "audio",
                  "role": "reference"
                },
                "image_url": {
                  "kind": "image",
                  "role": "reference"
                },
                "video_url": {
                  "kind": "video",
                  "role": "reference"
                }
              }
            },
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "prompt": {
            "description": "Text prompt describing the video to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "resolution": {
            "anyOf": [
              {
                "enum": [
                  "720p"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "720p",
            "description": "Output resolution tier, not exact pixel dimensions.",
            "x-evidence": "strong"
          },
          "webhook_url": {
            "description": "HTTPS webhook callback URL.",
            "format": "uri",
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "happywan",
      "name": "Happywan",
      "description": "Alibaba's next-generation video model and successor to the Wan series. A single model handles text-to-video, image-to-video (first/last frame) and reference-to-video, accepting up to 70 references (images, videos, audio) per request. Generates up to 45-second clips at up to 1080p in one pass, with native dialogue, music and on-screen text in 30+ languages and dialects, plus localized video editing.",
      "inputModalities": [
        "text",
        "image",
        "video",
        "audio"
      ],
      "pricingLines": [
        {
          "billable": "input_video_seconds",
          "unit": "second",
          "cost_usd": 0.1941
        },
        {
          "billable": "input_video_seconds",
          "unit": "second",
          "cost_usd": 0.0971
        },
        {
          "billable": "input_video_seconds",
          "unit": "second",
          "cost_usd": 0.0485
        },
        {
          "billable": "video_generation",
          "unit": "second",
          "cost_usd": 0.1941
        },
        {
          "billable": "video_generation",
          "unit": "second",
          "cost_usd": 0.0971
        },
        {
          "billable": "video_generation",
          "unit": "second",
          "cost_usd": 0.0485
        }
      ],
      "schema": {
        "additionalProperties": false,
        "allOf": [
          {
            "not": {
              "required": [
                "frame_images",
                "input_references"
              ]
            }
          }
        ],
        "anyOf": [
          {
            "required": [
              "prompt"
            ]
          },
          {
            "properties": {
              "frame_images": {
                "minItems": 1,
                "type": "array"
              }
            },
            "required": [
              "frame_images"
            ]
          },
          {
            "properties": {
              "input_references": {
                "minItems": 1,
                "type": "array"
              }
            },
            "required": [
              "input_references"
            ]
          },
          {
            "not": {
              "required": [
                "model"
              ]
            }
          }
        ],
        "properties": {
          "aspect_ratio": {
            "anyOf": [
              {
                "enum": [
                  "21:9",
                  "16:9",
                  "4:3",
                  "1:1",
                  "3:4",
                  "9:16"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "enum"
                }
              },
              {
                "const": "adaptive",
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "adaptive"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "adaptive",
            "description": "Output aspect ratio, or adaptive to follow the input image when supported by the model.",
            "x-evidence": "strong"
          },
          "duration": {
            "anyOf": [
              {
                "const": -1
              },
              {
                "minimum": 1,
                "type": "integer"
              },
              {
                "type": "null"
              }
            ],
            "default": -1,
            "description": "Video duration in seconds.",
            "enum": [
              -1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12,
              13,
              14,
              15,
              16,
              17,
              18,
              19,
              20,
              21,
              22,
              23,
              24,
              25,
              26,
              27,
              28,
              29,
              30,
              31,
              32,
              33,
              34,
              35,
              36,
              37,
              38,
              39,
              40,
              41,
              42,
              43,
              44,
              45,
              null
            ],
            "x-evidence": "strong"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (passthrough escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "watermark": {
                "default": false,
                "description": "Whether to add a watermark. Upstream default is model-specific (Wan=false, HappyHorse=true; under parameters)",
                "type": "boolean",
                "x-doc": "https://help.aliyun.com/zh/model-studio/text-to-video-api-reference",
                "x-providers": {
                  "wan3.0": {
                    "to": [
                      "watermark"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "wan3.0",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "frame_images": {
            "allOf": [
              {
                "contains": {
                  "properties": {
                    "frame_type": {
                      "const": "first_frame"
                    }
                  },
                  "required": [
                    "frame_type"
                  ]
                },
                "maxContains": 1,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "frame_type": {
                      "const": "last_frame"
                    }
                  },
                  "required": [
                    "frame_type"
                  ]
                },
                "maxContains": 1,
                "minContains": 0
              }
            ],
            "description": "First/last frame reference images for image-to-video generation.",
            "items": {
              "additionalProperties": false,
              "properties": {
                "frame_type": {
                  "enum": [
                    "first_frame",
                    "last_frame"
                  ],
                  "type": "string"
                },
                "image_url": {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "format": "uri",
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "image_url",
                "frame_type"
              ],
              "type": "object"
            },
            "maxItems": 2,
            "minItems": 1,
            "type": "array",
            "x-capability": "supports_first_last_frame",
            "x-evidence": "strong",
            "x-media": {
              "discriminator": "/frame_type",
              "valuePaths": [
                "/image_url/url"
              ],
              "variants": {
                "first_frame": {
                  "inputForms": [
                    "url",
                    "data_uri"
                  ],
                  "kind": "image",
                  "role": "first_frame"
                },
                "last_frame": {
                  "inputForms": [
                    "url",
                    "data_uri"
                  ],
                  "kind": "image",
                  "role": "last_frame"
                }
              }
            },
            "x-media-ref": true
          },
          "generate_audio": {
            "default": true,
            "description": "Whether to generate an audio track.",
            "type": [
              "boolean",
              "null"
            ],
            "x-capability": "supports_audio_gen",
            "x-evidence": "strong"
          },
          "input_references": {
            "allOf": [
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "image_url"
                    }
                  },
                  "required": [
                    "type"
                  ]
                },
                "maxContains": 50,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "video_url"
                    }
                  },
                  "required": [
                    "type"
                  ]
                },
                "maxContains": 10,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "audio_url"
                    }
                  },
                  "required": [
                    "type"
                  ]
                },
                "maxContains": 10,
                "minContains": 0
              }
            ],
            "description": "Guidance media references (image/video/audio) for video generation.",
            "items": {
              "additionalProperties": false,
              "properties": {
                "type": {
                  "enum": [
                    "image_url",
                    "video_url",
                    "audio_url"
                  ],
                  "type": "string"
                },
                "url": {
                  "format": "uri",
                  "type": "string"
                }
              },
              "required": [
                "type",
                "url"
              ],
              "type": "object"
            },
            "maxItems": 70,
            "minItems": 1,
            "type": "array",
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media": {
              "discriminator": "/type",
              "valuePaths": [
                "/url"
              ],
              "variants": {
                "audio_url": {
                  "inputForms": [
                    "url"
                  ],
                  "kind": "audio",
                  "role": "reference"
                },
                "image_url": {
                  "inputForms": [
                    "url",
                    "data_uri"
                  ],
                  "kind": "image",
                  "role": "reference"
                },
                "video_url": {
                  "inputForms": [
                    "url"
                  ],
                  "kind": "video",
                  "role": "reference"
                }
              }
            },
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "prompt": {
            "description": "Text prompt describing the video to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "reference_task_type": {
            "description": "Reference task mode when media references are given: auto (text/image-to-video), reference (new content from references), edit (modify the input video), extend (continue the input video). Vendor constraints apply, e.g. edit requires aspect_ratio=adaptive and duration=-1.",
            "enum": [
              "auto",
              "reference",
              "edit",
              "extend",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "resolution": {
            "anyOf": [
              {
                "enum": [
                  "480p",
                  "720p",
                  "1080p"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "1080p",
            "description": "Output resolution tier, not exact pixel dimensions.",
            "x-evidence": "strong"
          },
          "webhook_url": {
            "description": "HTTPS webhook callback URL.",
            "format": "uri",
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          }
        },
        "required": [
          "model"
        ],
        "type": "object"
      }
    },
    {
      "id": "minimax-h3-max",
      "name": "MiniMax H3 Max",
      "description": "MiniMax H3 (minimax-h3) is a general-purpose omni-modal generation model developed by the Chinese AI company MiniMax. It can jointly understand text, images, video, and audio while generating videos of up to 15 seconds in 2K resolution with native stereo sound. It is designed for advertising, branding, e-commerce, product design, UI/UX, and gaming. Compared with Hailuo 01 and Hailuo 02, H3 evolves from specialized video generation into a unified model for multimodal creation, reference-based editing, text rendering, and motion transfer.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "image_input",
          "unit": "image",
          "cost_usd": 0.0704
        },
        {
          "billable": "input_video_seconds",
          "unit": "second",
          "cost_usd": 0.15028
        },
        {
          "billable": "input_video_seconds",
          "unit": "second",
          "cost_usd": 0.05732
        },
        {
          "billable": "video_generation",
          "unit": "second",
          "cost_usd": 0.0704
        },
        {
          "billable": "video_generation",
          "unit": "second",
          "cost_usd": 0.05113
        }
      ],
      "schema": {
        "additionalProperties": false,
        "allOf": [
          {
            "not": {
              "properties": {
                "frame_images": {
                  "minItems": 1,
                  "type": "array"
                },
                "input_references": {
                  "minItems": 1,
                  "type": "array"
                }
              },
              "required": [
                "frame_images",
                "input_references"
              ]
            }
          },
          {
            "if": {
              "not": {
                "anyOf": [
                  {
                    "properties": {
                      "frame_images": {
                        "minItems": 1,
                        "type": "array"
                      }
                    },
                    "required": [
                      "frame_images"
                    ]
                  },
                  {
                    "properties": {
                      "input_references": {
                        "minItems": 1,
                        "type": "array"
                      }
                    },
                    "required": [
                      "input_references"
                    ]
                  }
                ]
              }
            },
            "then": {
              "properties": {
                "aspect_ratio": {
                  "not": {
                    "const": "adaptive"
                  }
                }
              }
            }
          }
        ],
        "properties": {
          "aspect_ratio": {
            "anyOf": [
              {
                "enum": [
                  "16:9",
                  "9:16",
                  "1:1",
                  "4:3",
                  "3:4",
                  "21:9"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "enum"
                }
              },
              {
                "const": "adaptive",
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "adaptive"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "16:9",
            "description": "Output aspect ratio, or adaptive to follow the input image when supported by the model.",
            "x-evidence": "strong"
          },
          "duration": {
            "default": 5,
            "description": "Video duration in seconds.",
            "maximum": 15,
            "minimum": 5,
            "type": [
              "integer",
              "null"
            ],
            "x-evidence": "strong"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (passthrough escape hatch; equivalent to OpenRouter provider).",
            "properties": {},
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "frame_images": {
            "allOf": [
              {
                "contains": {
                  "properties": {
                    "frame_type": {
                      "const": "first_frame"
                    }
                  },
                  "required": [
                    "frame_type"
                  ],
                  "type": "object"
                },
                "maxContains": 1,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "frame_type": {
                      "const": "last_frame"
                    }
                  },
                  "required": [
                    "frame_type"
                  ],
                  "type": "object"
                },
                "maxContains": 1,
                "minContains": 0
              }
            ],
            "description": "First/last frame reference images for image-to-video generation.",
            "items": {
              "additionalProperties": false,
              "properties": {
                "frame_type": {
                  "enum": [
                    "first_frame",
                    "last_frame"
                  ],
                  "type": "string"
                },
                "image_url": {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "format": "uri",
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "image_url",
                "frame_type"
              ],
              "type": "object"
            },
            "maxItems": 2,
            "minItems": 1,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_first_last_frame",
            "x-evidence": "strong",
            "x-media": {
              "discriminator": "/frame_type",
              "valuePaths": [
                "/image_url/url"
              ],
              "variants": {
                "first_frame": {
                  "kind": "image",
                  "role": "first_frame"
                },
                "last_frame": {
                  "kind": "image",
                  "role": "last_frame"
                }
              }
            },
            "x-media-ref": true
          },
          "input_references": {
            "allOf": [
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "image_url"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "maxContains": 9,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "video_url"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "maxContains": 3,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "audio_url"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "maxContains": 3,
                "minContains": 0
              }
            ],
            "description": "Guidance media references (image/video/audio) for video generation.",
            "items": {
              "additionalProperties": false,
              "properties": {
                "type": {
                  "enum": [
                    "image_url",
                    "video_url",
                    "audio_url"
                  ],
                  "type": "string"
                },
                "url": {
                  "format": "uri",
                  "type": "string"
                }
              },
              "required": [
                "type",
                "url"
              ],
              "type": "object"
            },
            "minItems": 1,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media": {
              "discriminator": "/type",
              "valuePaths": [
                "/url"
              ],
              "variants": {
                "audio_url": {
                  "kind": "audio",
                  "role": "reference"
                },
                "image_url": {
                  "kind": "image",
                  "role": "reference"
                },
                "video_url": {
                  "kind": "video",
                  "role": "reference"
                }
              }
            },
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "prompt": {
            "description": "Text prompt describing the video to generate.",
            "maxLength": 7000,
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "resolution": {
            "anyOf": [
              {
                "enum": [
                  "480P",
                  "768P"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "768P",
            "description": "Output resolution tier, not exact pixel dimensions.",
            "x-evidence": "strong"
          },
          "webhook_url": {
            "description": "HTTPS webhook callback URL.",
            "format": "uri",
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "mm-minimax-h3-max",
      "name": "Mm Minimax H3 Max",
      "description": "MiniMax H3 (minimax-h3) is a general-purpose omni-modal generation model developed by the Chinese AI company MiniMax. It can jointly understand text, images, video, and audio while generating videos of up to 15 seconds in 2K resolution with native stereo sound. It is designed for advertising, branding, e-commerce, product design, UI/UX, and gaming. Compared with Hailuo 01 and Hailuo 02, H3 evolves from specialized video generation into a unified model for multimodal creation, reference-based editing, text rendering, and motion transfer.",
      "inputModalities": [
        "text",
        "image"
      ],
      "pricingLines": [
        {
          "billable": "image_input",
          "unit": "image",
          "cost_usd": 0.0704
        },
        {
          "billable": "input_video_seconds",
          "unit": "second",
          "cost_usd": 0.15028
        },
        {
          "billable": "input_video_seconds",
          "unit": "second",
          "cost_usd": 0.05732
        },
        {
          "billable": "video_generation",
          "unit": "second",
          "cost_usd": 0.0704
        },
        {
          "billable": "video_generation",
          "unit": "second",
          "cost_usd": 0.05113
        }
      ],
      "schema": {
        "additionalProperties": false,
        "allOf": [
          {
            "not": {
              "properties": {
                "frame_images": {
                  "minItems": 1,
                  "type": "array"
                },
                "input_references": {
                  "minItems": 1,
                  "type": "array"
                }
              },
              "required": [
                "frame_images",
                "input_references"
              ]
            }
          },
          {
            "if": {
              "not": {
                "anyOf": [
                  {
                    "properties": {
                      "frame_images": {
                        "minItems": 1,
                        "type": "array"
                      }
                    },
                    "required": [
                      "frame_images"
                    ]
                  },
                  {
                    "properties": {
                      "input_references": {
                        "minItems": 1,
                        "type": "array"
                      }
                    },
                    "required": [
                      "input_references"
                    ]
                  }
                ]
              }
            },
            "then": {
              "properties": {
                "aspect_ratio": {
                  "not": {
                    "const": "adaptive"
                  }
                }
              }
            }
          }
        ],
        "properties": {
          "aspect_ratio": {
            "anyOf": [
              {
                "enum": [
                  "16:9",
                  "9:16",
                  "1:1",
                  "4:3",
                  "3:4",
                  "21:9"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "enum"
                }
              },
              {
                "const": "adaptive",
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "adaptive"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "16:9",
            "description": "Output aspect ratio, or adaptive to follow the input image when supported by the model.",
            "x-evidence": "strong"
          },
          "duration": {
            "default": 5,
            "description": "Video duration in seconds.",
            "maximum": 15,
            "minimum": 5,
            "type": [
              "integer",
              "null"
            ],
            "x-evidence": "strong"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (passthrough escape hatch; equivalent to OpenRouter provider).",
            "properties": {},
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "frame_images": {
            "allOf": [
              {
                "contains": {
                  "properties": {
                    "frame_type": {
                      "const": "first_frame"
                    }
                  },
                  "required": [
                    "frame_type"
                  ],
                  "type": "object"
                },
                "maxContains": 1,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "frame_type": {
                      "const": "last_frame"
                    }
                  },
                  "required": [
                    "frame_type"
                  ],
                  "type": "object"
                },
                "maxContains": 1,
                "minContains": 0
              }
            ],
            "description": "First/last frame reference images for image-to-video generation.",
            "items": {
              "additionalProperties": false,
              "properties": {
                "frame_type": {
                  "enum": [
                    "first_frame",
                    "last_frame"
                  ],
                  "type": "string"
                },
                "image_url": {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "format": "uri",
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "image_url",
                "frame_type"
              ],
              "type": "object"
            },
            "maxItems": 2,
            "minItems": 1,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_first_last_frame",
            "x-evidence": "strong",
            "x-media": {
              "discriminator": "/frame_type",
              "valuePaths": [
                "/image_url/url"
              ],
              "variants": {
                "first_frame": {
                  "kind": "image",
                  "role": "first_frame"
                },
                "last_frame": {
                  "kind": "image",
                  "role": "last_frame"
                }
              }
            },
            "x-media-ref": true
          },
          "input_references": {
            "allOf": [
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "image_url"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "maxContains": 9,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "video_url"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "maxContains": 3,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "audio_url"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "maxContains": 3,
                "minContains": 0
              }
            ],
            "description": "Guidance media references (image/video/audio) for video generation.",
            "items": {
              "additionalProperties": false,
              "properties": {
                "type": {
                  "enum": [
                    "image_url",
                    "video_url",
                    "audio_url"
                  ],
                  "type": "string"
                },
                "url": {
                  "format": "uri",
                  "type": "string"
                }
              },
              "required": [
                "type",
                "url"
              ],
              "type": "object"
            },
            "minItems": 1,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media": {
              "discriminator": "/type",
              "valuePaths": [
                "/url"
              ],
              "variants": {
                "audio_url": {
                  "kind": "audio",
                  "role": "reference"
                },
                "image_url": {
                  "kind": "image",
                  "role": "reference"
                },
                "video_url": {
                  "kind": "video",
                  "role": "reference"
                }
              }
            },
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "prompt": {
            "description": "Text prompt describing the video to generate.",
            "maxLength": 7000,
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "resolution": {
            "anyOf": [
              {
                "enum": [
                  "480P",
                  "768P"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "768P",
            "description": "Output resolution tier, not exact pixel dimensions.",
            "x-evidence": "strong"
          },
          "webhook_url": {
            "description": "HTTPS webhook callback URL.",
            "format": "uri",
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "wan3.0-video-prime",
      "name": "Wan3.0 Video Prime",
      "description": "Wan3.0 Video Prime is Alibaba Cloud’s preview high-speed edition of its All-in-One video model, positioned for faster-turnaround ads, ecommerce, short films, and editing. Aligned with Wan3.0 Video’s capabilities, it supports text-to-video, image-to-video, reference-based generation, document/webpage-to-video, up to 30 seconds at 30fps, 1080P output, adaptive aspect ratios, and native audio. It unifies modes that Wan 2.7 handled through separate task-specific models.",
      "inputModalities": [
        "text",
        "image",
        "video",
        "audio",
        "document",
        "link"
      ],
      "pricingLines": [
        {
          "billable": "input_video_seconds",
          "unit": "second",
          "cost_usd": 0.06338
        },
        {
          "billable": "input_video_seconds",
          "unit": "second",
          "cost_usd": 0.1268
        },
        {
          "billable": "input_video_seconds",
          "unit": "second",
          "cost_usd": 0.2535
        },
        {
          "billable": "video_generation",
          "unit": "second",
          "cost_usd": 0.06338
        },
        {
          "billable": "video_generation",
          "unit": "second",
          "cost_usd": 0.1268
        },
        {
          "billable": "video_generation",
          "unit": "second",
          "cost_usd": 0.2535
        },
        {
          "billable": "generate",
          "unit": "second",
          "cost_usd": 0.2535
        },
        {
          "billable": "generate",
          "unit": "second",
          "cost_usd": 0.06338
        },
        {
          "billable": "generate",
          "unit": "second",
          "cost_usd": 0.1268
        }
      ],
      "schema": {
        "additionalProperties": false,
        "allOf": [
          {
            "not": {
              "required": [
                "frame_images",
                "input_references"
              ]
            }
          },
          {
            "not": {
              "properties": {
                "input_references": {
                  "allOf": [
                    {
                      "contains": {
                        "properties": {
                          "type": {
                            "const": "file"
                          }
                        },
                        "required": [
                          "type"
                        ]
                      }
                    },
                    {
                      "contains": {
                        "properties": {
                          "type": {
                            "const": "link"
                          }
                        },
                        "required": [
                          "type"
                        ]
                      }
                    }
                  ]
                }
              },
              "required": [
                "input_references"
              ]
            }
          }
        ],
        "anyOf": [
          {
            "required": [
              "prompt"
            ]
          },
          {
            "properties": {
              "frame_images": {
                "minItems": 1,
                "type": "array"
              }
            },
            "required": [
              "frame_images"
            ]
          },
          {
            "properties": {
              "input_references": {
                "minItems": 1,
                "type": "array"
              }
            },
            "required": [
              "input_references"
            ]
          },
          {
            "not": {
              "required": [
                "model"
              ]
            }
          }
        ],
        "properties": {
          "aspect_ratio": {
            "anyOf": [
              {
                "enum": [
                  "21:9",
                  "16:9",
                  "4:3",
                  "1:1",
                  "3:4",
                  "9:16"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "enum"
                }
              },
              {
                "const": "adaptive",
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "adaptive"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "adaptive",
            "description": "Output aspect ratio, or adaptive to follow the input image when supported by the model.",
            "x-evidence": "strong"
          },
          "duration": {
            "anyOf": [
              {
                "const": -1
              },
              {
                "minimum": 1,
                "type": "integer"
              },
              {
                "type": "null"
              }
            ],
            "default": 5,
            "description": "Video duration in seconds.",
            "enum": [
              -1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12,
              13,
              14,
              15,
              16,
              17,
              18,
              19,
              20,
              21,
              22,
              23,
              24,
              25,
              26,
              27,
              28,
              29,
              30,
              null
            ],
            "x-evidence": "strong"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (passthrough escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "prompt_extend": {
                "default": true,
                "description": "Intelligent prompt rewriting; an LLM rewrites the input prompt (under parameters)",
                "type": "boolean",
                "x-doc": "https://help.aliyun.com/zh/model-studio/text-to-video-api-reference",
                "x-providers": {
                  "wan3.0": {
                    "to": [
                      "prompt_extend"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "wan3.0",
                "x-vendor-field": true
              },
              "watermark": {
                "default": false,
                "description": "Whether to add a watermark. Upstream default is model-specific (Wan=false, HappyHorse=true; under parameters)",
                "type": "boolean",
                "x-doc": "https://help.aliyun.com/zh/model-studio/text-to-video-api-reference",
                "x-providers": {
                  "wan3.0": {
                    "to": [
                      "watermark"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "wan3.0",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "frame_images": {
            "allOf": [
              {
                "contains": {
                  "properties": {
                    "frame_type": {
                      "const": "first_frame"
                    }
                  },
                  "required": [
                    "frame_type"
                  ]
                },
                "maxContains": 1,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "frame_type": {
                      "const": "last_frame"
                    }
                  },
                  "required": [
                    "frame_type"
                  ]
                },
                "maxContains": 1,
                "minContains": 0
              }
            ],
            "description": "First/last frame reference images for image-to-video generation.",
            "items": {
              "additionalProperties": false,
              "properties": {
                "frame_type": {
                  "enum": [
                    "first_frame",
                    "last_frame"
                  ],
                  "type": "string"
                },
                "image_url": {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "format": "uri",
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "image_url",
                "frame_type"
              ],
              "type": "object"
            },
            "maxItems": 2,
            "minItems": 1,
            "type": "array",
            "x-capability": "supports_first_last_frame",
            "x-evidence": "strong",
            "x-media": {
              "discriminator": "/frame_type",
              "valuePaths": [
                "/image_url/url"
              ],
              "variants": {
                "first_frame": {
                  "kind": "image",
                  "role": "first_frame"
                },
                "last_frame": {
                  "kind": "image",
                  "role": "last_frame"
                }
              }
            },
            "x-media-ref": true
          },
          "generate_audio": {
            "default": true,
            "description": "Whether to generate an audio track.",
            "type": [
              "boolean",
              "null"
            ],
            "x-capability": "supports_audio_gen",
            "x-evidence": "strong"
          },
          "input_references": {
            "allOf": [
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "image_url"
                    }
                  },
                  "required": [
                    "type"
                  ]
                },
                "maxContains": 10,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "video_url"
                    }
                  },
                  "required": [
                    "type"
                  ]
                },
                "maxContains": 5,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "audio_url"
                    }
                  },
                  "required": [
                    "type"
                  ]
                },
                "maxContains": 5,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "file"
                    }
                  },
                  "required": [
                    "type"
                  ]
                },
                "maxContains": 1,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "link"
                    }
                  },
                  "required": [
                    "type"
                  ]
                },
                "maxContains": 1,
                "minContains": 0
              }
            ],
            "description": "Guidance media references (image/video/audio) for video generation.",
            "items": {
              "additionalProperties": false,
              "properties": {
                "type": {
                  "enum": [
                    "image_url",
                    "video_url",
                    "audio_url",
                    "file",
                    "link"
                  ],
                  "type": "string"
                },
                "url": {
                  "format": "uri",
                  "type": "string"
                }
              },
              "required": [
                "type",
                "url"
              ],
              "type": "object"
            },
            "maxItems": 21,
            "minItems": 1,
            "type": "array",
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media": {
              "discriminator": "/type",
              "valuePaths": [
                "/url"
              ],
              "variants": {
                "audio_url": {
                  "kind": "audio",
                  "role": "reference"
                },
                "image_url": {
                  "kind": "image",
                  "role": "reference"
                },
                "video_url": {
                  "kind": "video",
                  "role": "reference"
                }
              }
            },
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "prompt": {
            "description": "Text prompt describing the video to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "reference_task_type": {
            "description": "Reference task mode when media references are given: auto (text/image-to-video), reference (new content from references), edit (modify the input video), extend (continue the input video). Vendor constraints apply, e.g. edit requires aspect_ratio=adaptive and duration=-1.",
            "enum": [
              "auto",
              "reference",
              "edit",
              "extend",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "resolution": {
            "anyOf": [
              {
                "enum": [
                  "480p",
                  "720p",
                  "1080p"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "1080p",
            "description": "Output resolution tier, not exact pixel dimensions.",
            "x-evidence": "strong"
          },
          "seed": {
            "description": "Random seed for reproducibility.",
            "maximum": 2147483647,
            "minimum": 0,
            "type": [
              "integer",
              "null"
            ],
            "x-evidence": "strong"
          },
          "webhook_url": {
            "description": "HTTPS webhook callback URL.",
            "format": "uri",
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          }
        },
        "required": [
          "model"
        ],
        "type": "object"
      }
    },
    {
      "id": "wan3.0-video",
      "name": "Wan3.0 Video",
      "description": "Wan 3.0 (Tongyi Wanxiang 3.0) is an integrated video generation and editing model launched by Alibaba’s Tongyi Lab. It is suitable for scenarios such as advertising, e-commerce, short films, character animation, video editing, and document-to-video. Its advantages include native support for videos up to 30 seconds long and the unified handling of reference content such as text, images, audio, video, documents, spreadsheets, presentations, and web pages, delivering more realistic visuals and audio, stable character consistency, and capabilities for referencing, editing, replication, and driving. Compared with Wan 2.7, which split text-to-video, image-to-video, reference generation, and editing across multiple models, Wan 3.0 integrates these capabilities into a single model, making the creative workflow more unified and flexible.",
      "inputModalities": [
        "text",
        "image",
        "video",
        "audio",
        "document",
        "link"
      ],
      "pricingLines": [
        {
          "billable": "input_video_seconds",
          "unit": "second",
          "cost_usd": 0.04225
        },
        {
          "billable": "input_video_seconds",
          "unit": "second",
          "cost_usd": 0.0845
        },
        {
          "billable": "input_video_seconds",
          "unit": "second",
          "cost_usd": 0.169
        },
        {
          "billable": "video_generation",
          "unit": "second",
          "cost_usd": 0.04225
        },
        {
          "billable": "video_generation",
          "unit": "second",
          "cost_usd": 0.0845
        },
        {
          "billable": "video_generation",
          "unit": "second",
          "cost_usd": 0.169
        },
        {
          "billable": "generate",
          "unit": "second",
          "cost_usd": 0.169
        },
        {
          "billable": "generate",
          "unit": "second",
          "cost_usd": 0.04225
        },
        {
          "billable": "generate",
          "unit": "second",
          "cost_usd": 0.0845
        }
      ],
      "schema": {
        "additionalProperties": false,
        "allOf": [
          {
            "not": {
              "required": [
                "frame_images",
                "input_references"
              ]
            }
          },
          {
            "not": {
              "properties": {
                "input_references": {
                  "allOf": [
                    {
                      "contains": {
                        "properties": {
                          "type": {
                            "const": "file"
                          }
                        },
                        "required": [
                          "type"
                        ]
                      }
                    },
                    {
                      "contains": {
                        "properties": {
                          "type": {
                            "const": "link"
                          }
                        },
                        "required": [
                          "type"
                        ]
                      }
                    }
                  ]
                }
              },
              "required": [
                "input_references"
              ]
            }
          }
        ],
        "anyOf": [
          {
            "required": [
              "prompt"
            ]
          },
          {
            "properties": {
              "frame_images": {
                "minItems": 1,
                "type": "array"
              }
            },
            "required": [
              "frame_images"
            ]
          },
          {
            "properties": {
              "input_references": {
                "minItems": 1,
                "type": "array"
              }
            },
            "required": [
              "input_references"
            ]
          },
          {
            "not": {
              "required": [
                "model"
              ]
            }
          }
        ],
        "properties": {
          "aspect_ratio": {
            "anyOf": [
              {
                "enum": [
                  "21:9",
                  "16:9",
                  "4:3",
                  "1:1",
                  "3:4",
                  "9:16"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "enum"
                }
              },
              {
                "const": "adaptive",
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "adaptive"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "adaptive",
            "description": "Output aspect ratio, or adaptive to follow the input image when supported by the model.",
            "x-evidence": "strong"
          },
          "duration": {
            "anyOf": [
              {
                "const": -1
              },
              {
                "minimum": 1,
                "type": "integer"
              },
              {
                "type": "null"
              }
            ],
            "default": 5,
            "description": "Video duration in seconds.",
            "enum": [
              -1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12,
              13,
              14,
              15,
              16,
              17,
              18,
              19,
              20,
              21,
              22,
              23,
              24,
              25,
              26,
              27,
              28,
              29,
              30,
              null
            ],
            "x-evidence": "strong"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (passthrough escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "prompt_extend": {
                "default": true,
                "description": "Intelligent prompt rewriting; an LLM rewrites the input prompt (under parameters)",
                "type": "boolean",
                "x-doc": "https://help.aliyun.com/zh/model-studio/text-to-video-api-reference",
                "x-providers": {
                  "wan3.0": {
                    "to": [
                      "prompt_extend"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "wan3.0",
                "x-vendor-field": true
              },
              "watermark": {
                "default": false,
                "description": "Whether to add a watermark. Upstream default is model-specific (Wan=false, HappyHorse=true; under parameters)",
                "type": "boolean",
                "x-doc": "https://help.aliyun.com/zh/model-studio/text-to-video-api-reference",
                "x-providers": {
                  "wan3.0": {
                    "to": [
                      "watermark"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "wan3.0",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "frame_images": {
            "allOf": [
              {
                "contains": {
                  "properties": {
                    "frame_type": {
                      "const": "first_frame"
                    }
                  },
                  "required": [
                    "frame_type"
                  ]
                },
                "maxContains": 1,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "frame_type": {
                      "const": "last_frame"
                    }
                  },
                  "required": [
                    "frame_type"
                  ]
                },
                "maxContains": 1,
                "minContains": 0
              }
            ],
            "description": "First/last frame reference images for image-to-video generation.",
            "items": {
              "additionalProperties": false,
              "properties": {
                "frame_type": {
                  "enum": [
                    "first_frame",
                    "last_frame"
                  ],
                  "type": "string"
                },
                "image_url": {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "format": "uri",
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "image_url",
                "frame_type"
              ],
              "type": "object"
            },
            "maxItems": 2,
            "minItems": 1,
            "type": "array",
            "x-capability": "supports_first_last_frame",
            "x-evidence": "strong",
            "x-media": {
              "discriminator": "/frame_type",
              "valuePaths": [
                "/image_url/url"
              ],
              "variants": {
                "first_frame": {
                  "inputForms": [
                    "url",
                    "data_uri"
                  ],
                  "kind": "image",
                  "role": "first_frame"
                },
                "last_frame": {
                  "inputForms": [
                    "url",
                    "data_uri"
                  ],
                  "kind": "image",
                  "role": "last_frame"
                }
              }
            },
            "x-media-ref": true
          },
          "generate_audio": {
            "default": true,
            "description": "Whether to generate an audio track.",
            "type": [
              "boolean",
              "null"
            ],
            "x-capability": "supports_audio_gen",
            "x-evidence": "strong"
          },
          "input_references": {
            "allOf": [
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "image_url"
                    }
                  },
                  "required": [
                    "type"
                  ]
                },
                "maxContains": 10,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "video_url"
                    }
                  },
                  "required": [
                    "type"
                  ]
                },
                "maxContains": 5,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "audio_url"
                    }
                  },
                  "required": [
                    "type"
                  ]
                },
                "maxContains": 5,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "file"
                    }
                  },
                  "required": [
                    "type"
                  ]
                },
                "maxContains": 1,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "link"
                    }
                  },
                  "required": [
                    "type"
                  ]
                },
                "maxContains": 1,
                "minContains": 0
              }
            ],
            "description": "Guidance media references (image/video/audio) for video generation.",
            "items": {
              "additionalProperties": false,
              "properties": {
                "type": {
                  "enum": [
                    "image_url",
                    "video_url",
                    "audio_url",
                    "file",
                    "link"
                  ],
                  "type": "string"
                },
                "url": {
                  "format": "uri",
                  "type": "string"
                }
              },
              "required": [
                "type",
                "url"
              ],
              "type": "object"
            },
            "maxItems": 21,
            "minItems": 1,
            "type": "array",
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media": {
              "discriminator": "/type",
              "valuePaths": [
                "/url"
              ],
              "variants": {
                "audio_url": {
                  "inputForms": [
                    "url"
                  ],
                  "kind": "audio",
                  "role": "reference"
                },
                "image_url": {
                  "inputForms": [
                    "url",
                    "data_uri"
                  ],
                  "kind": "image",
                  "role": "reference"
                },
                "video_url": {
                  "inputForms": [
                    "url"
                  ],
                  "kind": "video",
                  "role": "reference"
                }
              }
            },
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "prompt": {
            "description": "Text prompt describing the video to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "reference_task_type": {
            "description": "Reference task mode when media references are given: auto (text/image-to-video), reference (new content from references), edit (modify the input video), extend (continue the input video). Vendor constraints apply, e.g. edit requires aspect_ratio=adaptive and duration=-1.",
            "enum": [
              "auto",
              "reference",
              "edit",
              "extend",
              null
            ],
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          },
          "resolution": {
            "anyOf": [
              {
                "enum": [
                  "480p",
                  "720p",
                  "1080p"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "1080p",
            "description": "Output resolution tier, not exact pixel dimensions.",
            "x-evidence": "strong"
          },
          "seed": {
            "description": "Random seed for reproducibility.",
            "maximum": 2147483647,
            "minimum": 0,
            "type": [
              "integer",
              "null"
            ],
            "x-evidence": "strong"
          },
          "webhook_url": {
            "description": "HTTPS webhook callback URL.",
            "format": "uri",
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          }
        },
        "required": [
          "model"
        ],
        "type": "object"
      }
    },
    {
      "id": "doubao-seedance-2-5-260628",
      "name": "Doubao Seedance 2.5 260628",
      "description": "Seedance 2.5 is ByteDance Seed’s next-generation unified multimodal audio-video generation model, designed for filmmaking, advertising, education, simulation, and long-form content creation. It generates up to 30 seconds of synchronized audio and video in one pass and supports multi-round extensions. Compared with Seedance 2.0, it offers stronger storytelling, smoother transitions, richer reference support, improved realism, and more precise editing.",
      "inputModalities": [
        "text",
        "image",
        "video",
        "audio"
      ],
      "pricingLines": [
        {
          "billable": "video_generation",
          "unit": "token",
          "cost_usd": 3.07
        },
        {
          "billable": "video_generation",
          "unit": "token",
          "cost_usd": 5.01
        },
        {
          "billable": "video_generation",
          "unit": "token",
          "cost_usd": 7.44
        },
        {
          "billable": "video_generation",
          "unit": "token",
          "cost_usd": 12.46
        },
        {
          "billable": "video_generation",
          "unit": "token",
          "cost_usd": 6.79
        },
        {
          "billable": "video_generation",
          "unit": "token",
          "cost_usd": 11.32
        }
      ],
      "schema": {
        "additionalProperties": false,
        "allOf": [
          {
            "not": {
              "properties": {
                "frame_images": {
                  "minItems": 1,
                  "type": "array"
                },
                "input_references": {
                  "minItems": 1,
                  "type": "array"
                }
              },
              "required": [
                "frame_images",
                "input_references"
              ]
            }
          },
          {
            "if": {
              "properties": {
                "frame_images": {
                  "contains": {
                    "properties": {
                      "frame_type": {
                        "const": "last_frame"
                      }
                    },
                    "required": [
                      "frame_type"
                    ],
                    "type": "object"
                  },
                  "minContains": 1,
                  "type": "array"
                }
              },
              "required": [
                "frame_images"
              ]
            },
            "then": {
              "properties": {
                "frame_images": {
                  "contains": {
                    "properties": {
                      "frame_type": {
                        "const": "first_frame"
                      }
                    },
                    "required": [
                      "frame_type"
                    ],
                    "type": "object"
                  },
                  "minContains": 1
                }
              }
            }
          },
          {
            "if": {
              "properties": {
                "extra": {
                  "properties": {
                    "omni_reference_task_type": {
                      "const": "edit"
                    }
                  },
                  "required": [
                    "omni_reference_task_type"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "extra"
              ]
            },
            "then": {
              "properties": {
                "aspect_ratio": {
                  "const": "adaptive"
                },
                "duration": {
                  "const": -1
                },
                "input_references": {
                  "contains": {
                    "properties": {
                      "type": {
                        "const": "video_url"
                      }
                    },
                    "required": [
                      "type"
                    ],
                    "type": "object"
                  },
                  "minContains": 1,
                  "minItems": 1,
                  "type": "array"
                }
              },
              "required": [
                "input_references",
                "aspect_ratio",
                "duration"
              ]
            }
          },
          {
            "if": {
              "properties": {
                "extra": {
                  "properties": {
                    "omni_reference_task_type": {
                      "const": "extend"
                    }
                  },
                  "required": [
                    "omni_reference_task_type"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "extra"
              ]
            },
            "then": {
              "properties": {
                "aspect_ratio": {
                  "const": "adaptive"
                },
                "input_references": {
                  "contains": {
                    "properties": {
                      "type": {
                        "const": "video_url"
                      }
                    },
                    "required": [
                      "type"
                    ],
                    "type": "object"
                  },
                  "minContains": 1,
                  "minItems": 1,
                  "type": "array"
                }
              },
              "required": [
                "input_references",
                "aspect_ratio"
              ]
            }
          },
          {
            "if": {
              "properties": {
                "frame_images": {
                  "minItems": 1,
                  "type": "array"
                }
              },
              "required": [
                "frame_images"
              ]
            },
            "then": {
              "properties": {
                "aspect_ratio": {
                  "const": "adaptive"
                }
              },
              "required": [
                "aspect_ratio"
              ]
            }
          },
          {
            "if": {
              "properties": {
                "extra": {
                  "required": [
                    "omni_reference_task_type"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "extra"
              ]
            },
            "then": {
              "properties": {
                "input_references": {
                  "minItems": 1,
                  "type": "array"
                }
              },
              "required": [
                "input_references"
              ]
            }
          }
        ],
        "properties": {
          "aspect_ratio": {
            "anyOf": [
              {
                "enum": [
                  "16:9",
                  "9:16",
                  "1:1",
                  "4:3",
                  "3:4",
                  "21:9"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "enum"
                }
              },
              {
                "const": "adaptive",
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "adaptive"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "adaptive",
            "description": "Output aspect ratio, or adaptive to follow the input image when supported by the model.",
            "x-evidence": "strong"
          },
          "duration": {
            "anyOf": [
              {
                "const": -1
              },
              {
                "const": 4
              },
              {
                "const": 5
              },
              {
                "const": 6
              },
              {
                "const": 7
              },
              {
                "const": 8
              },
              {
                "const": 9
              },
              {
                "const": 10
              },
              {
                "const": 11
              },
              {
                "const": 12
              },
              {
                "const": 13
              },
              {
                "const": 14
              },
              {
                "const": 15
              },
              {
                "const": 16
              },
              {
                "const": 17
              },
              {
                "const": 18
              },
              {
                "const": 19
              },
              {
                "const": 20
              },
              {
                "const": 21
              },
              {
                "const": 22
              },
              {
                "const": 23
              },
              {
                "const": 24
              },
              {
                "const": 25
              },
              {
                "const": 26
              },
              {
                "const": 27
              },
              {
                "const": 28
              },
              {
                "const": 29
              },
              {
                "const": 30
              },
              {
                "const": null
              }
            ],
            "default": -1,
            "description": "Video duration in seconds.",
            "x-evidence": "strong"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (passthrough escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "execution_expires_after": {
                "default": 172800,
                "description": "Task timeout (seconds), counted from created_at; marked expired on timeout",
                "maximum": 259200,
                "minimum": 3600,
                "type": "integer",
                "x-doc": "https://www.volcengine.com/docs/82379/1520757",
                "x-providers": {
                  "generate": {
                    "to": [
                      "execution_expires_after"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "omni_reference_task_type": {
                "default": "auto",
                "description": "Seedance 2.5 task mode for omnidirectional reference workflows.",
                "enum": [
                  "auto",
                  "reference",
                  "edit",
                  "extend"
                ],
                "type": "string"
              },
              "output_format": {
                "default": "mp4",
                "description": "Output video container format.",
                "enum": [
                  "mp4",
                  "mov"
                ],
                "type": "string"
              },
              "priority": {
                "default": 0,
                "description": "Execution priority; higher runs earlier (queue-jumping within the same endpoint), FIFO at the same level, does not interrupt running tasks. 2.0 series only, not configurable for flex",
                "maximum": 9,
                "minimum": 0,
                "type": "integer",
                "x-doc": "https://www.volcengine.com/docs/82379/1520757",
                "x-providers": {
                  "generate": {
                    "to": [
                      "priority"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "return_last_frame": {
                "default": false,
                "description": "Return the last-frame image (png, same dimensions, no watermark) for continuous generation",
                "type": "boolean",
                "x-doc": "https://www.volcengine.com/docs/82379/1520757",
                "x-providers": {
                  "generate": {
                    "to": [
                      "return_last_frame"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "safety_identifier": {
                "description": "Unique end-user identifier (ASCII ≤64 chars) for abuse detection; hashing recommended. 2.0 series only",
                "maxLength": 64,
                "pattern": "^[\\x20-\\x7E]*$",
                "type": "string",
                "x-doc": "https://www.volcengine.com/docs/82379/1520757",
                "x-providers": {
                  "generate": {
                    "to": [
                      "safety_identifier"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "tools": {
                "description": "Tools the model can call (object[]); official docs do not expand sub-properties. 2.0 series only",
                "items": {
                  "additionalProperties": false,
                  "properties": {
                    "type": {
                      "enum": [
                        "web_search"
                      ],
                      "type": "string"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "type": "array",
                "x-doc": "https://www.volcengine.com/docs/82379/1520757",
                "x-providers": {
                  "generate": {
                    "to": [
                      "tools"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "watermark": {
                "default": false,
                "description": "true adds an 'AI-generated' watermark in the bottom-right corner",
                "type": "boolean",
                "x-doc": "https://www.volcengine.com/docs/82379/1520757",
                "x-providers": {
                  "generate": {
                    "to": [
                      "watermark"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "frame_images": {
            "allOf": [
              {
                "contains": {
                  "properties": {
                    "frame_type": {
                      "const": "first_frame"
                    }
                  },
                  "required": [
                    "frame_type"
                  ],
                  "type": "object"
                },
                "maxContains": 1,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "frame_type": {
                      "const": "last_frame"
                    }
                  },
                  "required": [
                    "frame_type"
                  ],
                  "type": "object"
                },
                "maxContains": 1,
                "minContains": 0
              }
            ],
            "description": "First/last frame reference images for image-to-video generation.",
            "items": {
              "additionalProperties": false,
              "properties": {
                "frame_type": {
                  "enum": [
                    "first_frame",
                    "last_frame"
                  ],
                  "type": "string"
                },
                "image_url": {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "format": "uri",
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "image_url",
                "frame_type"
              ],
              "type": "object"
            },
            "maxItems": 2,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_first_last_frame",
            "x-evidence": "strong",
            "x-media": {
              "discriminator": "/frame_type",
              "valuePaths": [
                "/image_url/url"
              ],
              "variants": {
                "first_frame": {
                  "kind": "image",
                  "role": "first_frame"
                },
                "last_frame": {
                  "kind": "image",
                  "role": "last_frame"
                }
              }
            },
            "x-media-ref": true
          },
          "generate_audio": {
            "default": true,
            "description": "Whether to generate an audio track.",
            "type": [
              "boolean",
              "null"
            ],
            "x-capability": "supports_audio_gen",
            "x-evidence": "strong"
          },
          "input_references": {
            "allOf": [
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "image_url"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "maxContains": 30,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "video_url"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "maxContains": 10,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "audio_url"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "maxContains": 10,
                "minContains": 0
              }
            ],
            "description": "Guidance media references (image/video/audio) for video generation.",
            "items": {
              "additionalProperties": false,
              "properties": {
                "type": {
                  "enum": [
                    "image_url",
                    "video_url",
                    "audio_url",
                    "file",
                    "link"
                  ],
                  "type": "string"
                },
                "url": {
                  "format": "uri",
                  "type": "string"
                }
              },
              "required": [
                "type",
                "url"
              ],
              "type": "object"
            },
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media": {
              "discriminator": "/type",
              "valuePaths": [
                "/url"
              ],
              "variants": {
                "audio_url": {
                  "kind": "audio",
                  "role": "reference"
                },
                "image_url": {
                  "kind": "image",
                  "role": "reference"
                },
                "video_url": {
                  "kind": "video",
                  "role": "reference"
                }
              }
            },
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "prompt": {
            "description": "Text prompt describing the video to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "resolution": {
            "anyOf": [
              {
                "enum": [
                  "480p",
                  "720p",
                  "1080p",
                  "4K"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "720p",
            "description": "Output resolution tier, not exact pixel dimensions.",
            "x-evidence": "strong"
          },
          "webhook_url": {
            "description": "HTTPS webhook callback URL.",
            "format": "uri",
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "minimax-h3",
      "name": "MiniMax H3",
      "description": "MiniMax H3 (minimax-h3) is a general-purpose omni-modal generation model developed by the Chinese AI company MiniMax. It can jointly understand text, images, video, and audio while generating videos of up to 15 seconds in 2K resolution with native stereo sound. It is designed for advertising, branding, e-commerce, product design, UI/UX, and gaming. Compared with Hailuo 01 and Hailuo 02, H3 evolves from specialized video generation into a unified model for multimodal creation, reference-based editing, text rendering, and motion transfer.",
      "inputModalities": [
        "text",
        "image",
        "video",
        "audio"
      ],
      "pricingLines": [
        {
          "billable": "image_input",
          "unit": "image",
          "cost_usd": 0.0282
        },
        {
          "billable": "input_video_seconds",
          "unit": "second",
          "cost_usd": 0.12397
        },
        {
          "billable": "input_video_seconds",
          "unit": "second",
          "cost_usd": 0.07744
        },
        {
          "billable": "video_generation",
          "unit": "second",
          "cost_usd": 0.12397
        },
        {
          "billable": "video_generation",
          "unit": "second",
          "cost_usd": 0.07744
        }
      ],
      "schema": {
        "additionalProperties": false,
        "allOf": [
          {
            "not": {
              "properties": {
                "frame_images": {
                  "minItems": 1,
                  "type": "array"
                },
                "input_references": {
                  "minItems": 1,
                  "type": "array"
                }
              },
              "required": [
                "frame_images",
                "input_references"
              ]
            }
          },
          {
            "if": {
              "not": {
                "anyOf": [
                  {
                    "properties": {
                      "frame_images": {
                        "minItems": 1,
                        "type": "array"
                      }
                    },
                    "required": [
                      "frame_images"
                    ]
                  },
                  {
                    "properties": {
                      "input_references": {
                        "minItems": 1,
                        "type": "array"
                      }
                    },
                    "required": [
                      "input_references"
                    ]
                  }
                ]
              }
            },
            "then": {
              "properties": {
                "aspect_ratio": {
                  "not": {
                    "const": "adaptive"
                  }
                }
              }
            }
          }
        ],
        "properties": {
          "aspect_ratio": {
            "anyOf": [
              {
                "enum": [
                  "16:9",
                  "9:16",
                  "1:1",
                  "4:3",
                  "3:4",
                  "21:9"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "enum"
                }
              },
              {
                "const": "adaptive",
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "adaptive"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "16:9",
            "description": "Output aspect ratio, or adaptive to follow the input image when supported by the model.",
            "x-evidence": "strong"
          },
          "duration": {
            "anyOf": [
              {
                "const": -1
              },
              {
                "minimum": 1,
                "type": "integer"
              },
              {
                "type": "null"
              }
            ],
            "default": 5,
            "description": "Video duration in seconds.",
            "maximum": 15,
            "minimum": 4,
            "x-evidence": "strong"
          },
          "extra": {
            "additionalProperties": true,
            "description": "Vendor-specific long-tail parameter passthrough (passthrough escape hatch; equivalent to OpenRouter provider).",
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "frame_images": {
            "allOf": [
              {
                "contains": {
                  "properties": {
                    "frame_type": {
                      "const": "first_frame"
                    }
                  },
                  "required": [
                    "frame_type"
                  ],
                  "type": "object"
                },
                "maxContains": 1,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "frame_type": {
                      "const": "last_frame"
                    }
                  },
                  "required": [
                    "frame_type"
                  ],
                  "type": "object"
                },
                "maxContains": 1,
                "minContains": 0
              }
            ],
            "description": "First/last frame reference images for image-to-video generation.",
            "items": {
              "additionalProperties": false,
              "properties": {
                "frame_type": {
                  "enum": [
                    "first_frame",
                    "last_frame"
                  ],
                  "type": "string"
                },
                "image_url": {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "format": "uri",
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "image_url",
                "frame_type"
              ],
              "type": "object"
            },
            "maxItems": 2,
            "minItems": 1,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_first_last_frame",
            "x-evidence": "strong",
            "x-media": {
              "discriminator": "/frame_type",
              "valuePaths": [
                "/image_url/url"
              ],
              "variants": {
                "first_frame": {
                  "kind": "image",
                  "role": "first_frame"
                },
                "last_frame": {
                  "kind": "image",
                  "role": "last_frame"
                }
              }
            },
            "x-media-ref": true
          },
          "input_references": {
            "allOf": [
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "image_url"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "maxContains": 9,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "video_url"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "maxContains": 3,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "audio_url"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "maxContains": 3,
                "minContains": 0
              }
            ],
            "description": "Guidance media references (image/video/audio) for video generation.",
            "items": {
              "additionalProperties": false,
              "properties": {
                "type": {
                  "enum": [
                    "image_url",
                    "video_url",
                    "audio_url"
                  ],
                  "type": "string"
                },
                "url": {
                  "format": "uri",
                  "type": "string"
                }
              },
              "required": [
                "type",
                "url"
              ],
              "type": "object"
            },
            "minItems": 1,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media": {
              "discriminator": "/type",
              "valuePaths": [
                "/url"
              ],
              "variants": {
                "audio_url": {
                  "kind": "audio",
                  "role": "reference"
                },
                "image_url": {
                  "kind": "image",
                  "role": "reference"
                },
                "video_url": {
                  "kind": "video",
                  "role": "reference"
                }
              }
            },
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "prompt": {
            "description": "Text prompt describing the video to generate.",
            "maxLength": 7000,
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "resolution": {
            "anyOf": [
              {
                "enum": [
                  "768P",
                  "2K"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "768P",
            "description": "Output resolution tier, not exact pixel dimensions.",
            "x-evidence": "strong"
          },
          "webhook_url": {
            "description": "HTTPS webhook callback URL.",
            "format": "uri",
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "mm-minimax-h3",
      "name": "Mm Minimax H3",
      "description": "MiniMax H3 is an open, general-purpose multimodal video model provided by MiniMax that can uniformly understand text, images, video, and audio inputs, and perform video generation, reference-based creation, and video editing.",
      "inputModalities": [
        "text",
        "image",
        "video",
        "audio"
      ],
      "pricingLines": [
        {
          "billable": "image_input",
          "unit": "image",
          "cost_usd": 0.0282
        },
        {
          "billable": "input_video_seconds",
          "unit": "second",
          "cost_usd": 0.12397
        },
        {
          "billable": "input_video_seconds",
          "unit": "second",
          "cost_usd": 0.07744
        },
        {
          "billable": "video_generation",
          "unit": "second",
          "cost_usd": 0.12397
        },
        {
          "billable": "video_generation",
          "unit": "second",
          "cost_usd": 0.07744
        }
      ],
      "schema": {
        "additionalProperties": false,
        "allOf": [
          {
            "not": {
              "properties": {
                "frame_images": {
                  "minItems": 1,
                  "type": "array"
                },
                "input_references": {
                  "minItems": 1,
                  "type": "array"
                }
              },
              "required": [
                "frame_images",
                "input_references"
              ]
            }
          },
          {
            "if": {
              "not": {
                "anyOf": [
                  {
                    "properties": {
                      "frame_images": {
                        "minItems": 1,
                        "type": "array"
                      }
                    },
                    "required": [
                      "frame_images"
                    ]
                  },
                  {
                    "properties": {
                      "input_references": {
                        "minItems": 1,
                        "type": "array"
                      }
                    },
                    "required": [
                      "input_references"
                    ]
                  }
                ]
              }
            },
            "then": {
              "properties": {
                "aspect_ratio": {
                  "not": {
                    "const": "adaptive"
                  }
                }
              }
            }
          }
        ],
        "properties": {
          "aspect_ratio": {
            "anyOf": [
              {
                "enum": [
                  "16:9",
                  "9:16",
                  "1:1",
                  "4:3",
                  "3:4",
                  "21:9"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "enum"
                }
              },
              {
                "const": "adaptive",
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "adaptive"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "16:9",
            "description": "Output aspect ratio, or adaptive to follow the input image when supported by the model.",
            "x-evidence": "strong"
          },
          "duration": {
            "anyOf": [
              {
                "const": -1
              },
              {
                "minimum": 1,
                "type": "integer"
              },
              {
                "type": "null"
              }
            ],
            "default": 5,
            "description": "Video duration in seconds.",
            "maximum": 15,
            "minimum": 4,
            "x-evidence": "strong"
          },
          "extra": {
            "additionalProperties": true,
            "description": "Vendor-specific long-tail parameter passthrough (passthrough escape hatch; equivalent to OpenRouter provider).",
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "frame_images": {
            "allOf": [
              {
                "contains": {
                  "properties": {
                    "frame_type": {
                      "const": "first_frame"
                    }
                  },
                  "required": [
                    "frame_type"
                  ],
                  "type": "object"
                },
                "maxContains": 1,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "frame_type": {
                      "const": "last_frame"
                    }
                  },
                  "required": [
                    "frame_type"
                  ],
                  "type": "object"
                },
                "maxContains": 1,
                "minContains": 0
              }
            ],
            "description": "First/last frame reference images for image-to-video generation.",
            "items": {
              "additionalProperties": false,
              "properties": {
                "frame_type": {
                  "enum": [
                    "first_frame",
                    "last_frame"
                  ],
                  "type": "string"
                },
                "image_url": {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "format": "uri",
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "image_url",
                "frame_type"
              ],
              "type": "object"
            },
            "maxItems": 2,
            "minItems": 1,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_first_last_frame",
            "x-evidence": "strong",
            "x-media": {
              "discriminator": "/frame_type",
              "valuePaths": [
                "/image_url/url"
              ],
              "variants": {
                "first_frame": {
                  "kind": "image",
                  "role": "first_frame"
                },
                "last_frame": {
                  "kind": "image",
                  "role": "last_frame"
                }
              }
            },
            "x-media-ref": true
          },
          "input_references": {
            "allOf": [
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "image_url"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "maxContains": 9,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "video_url"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "maxContains": 3,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "audio_url"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "maxContains": 3,
                "minContains": 0
              }
            ],
            "description": "Guidance media references (image/video/audio) for video generation.",
            "items": {
              "additionalProperties": false,
              "properties": {
                "type": {
                  "enum": [
                    "image_url",
                    "video_url",
                    "audio_url"
                  ],
                  "type": "string"
                },
                "url": {
                  "format": "uri",
                  "type": "string"
                }
              },
              "required": [
                "type",
                "url"
              ],
              "type": "object"
            },
            "minItems": 1,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media": {
              "discriminator": "/type",
              "valuePaths": [
                "/url"
              ],
              "variants": {
                "audio_url": {
                  "kind": "audio",
                  "role": "reference"
                },
                "image_url": {
                  "kind": "image",
                  "role": "reference"
                },
                "video_url": {
                  "kind": "video",
                  "role": "reference"
                }
              }
            },
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "prompt": {
            "description": "Text prompt describing the video to generate.",
            "maxLength": 7000,
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "resolution": {
            "anyOf": [
              {
                "enum": [
                  "768P",
                  "2K"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "768P",
            "description": "Output resolution tier, not exact pixel dimensions.",
            "x-evidence": "strong"
          },
          "webhook_url": {
            "description": "HTTPS webhook callback URL.",
            "format": "uri",
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "doubao-seedance-2-0-260128",
      "name": "Doubao Seedance 2.0 260128",
      "description": "The Doubao large-model team has launched a new-generation professional-grade multimodal video-creation model, Seedance 2.0. It supports images, videos, and audio as multimodal reference inputs to generate videos, and also offers video editing and extension capabilities. It can accurately reproduce various details while maintaining stable character features, delivers highly realistic audiovisual stability, and is deeply adapted to core scenarios such as commercial advertising, film and TV production, and social media marketing.",
      "inputModalities": [
        "text",
        "image",
        "video",
        "audio"
      ],
      "pricingLines": [
        {
          "billable": "generate",
          "unit": "second",
          "cost_usd": 0.352
        },
        {
          "billable": "generate",
          "unit": "second",
          "cost_usd": 0.071
        },
        {
          "billable": "generate",
          "unit": "second",
          "cost_usd": 0.704
        },
        {
          "billable": "generate",
          "unit": "second",
          "cost_usd": 0.142
        },
        {
          "billable": "video_reference",
          "unit": "second",
          "cost_usd": 0.423
        },
        {
          "billable": "video_reference",
          "unit": "second",
          "cost_usd": 0.078
        },
        {
          "billable": "video_reference",
          "unit": "second",
          "cost_usd": 0.876
        },
        {
          "billable": "video_reference",
          "unit": "second",
          "cost_usd": 0.171
        }
      ],
      "schema": {
        "additionalProperties": false,
        "allOf": [
          {
            "not": {
              "properties": {
                "frame_images": {
                  "minItems": 1,
                  "type": "array"
                },
                "input_references": {
                  "minItems": 1,
                  "type": "array"
                }
              },
              "required": [
                "frame_images",
                "input_references"
              ]
            }
          },
          {
            "if": {
              "properties": {
                "frame_images": {
                  "contains": {
                    "properties": {
                      "frame_type": {
                        "const": "last_frame"
                      }
                    },
                    "required": [
                      "frame_type"
                    ],
                    "type": "object"
                  },
                  "minContains": 1,
                  "type": "array"
                }
              },
              "required": [
                "frame_images"
              ]
            },
            "then": {
              "properties": {
                "frame_images": {
                  "contains": {
                    "properties": {
                      "frame_type": {
                        "const": "first_frame"
                      }
                    },
                    "required": [
                      "frame_type"
                    ],
                    "type": "object"
                  },
                  "minContains": 1
                }
              }
            }
          }
        ],
        "properties": {
          "aspect_ratio": {
            "anyOf": [
              {
                "enum": [
                  "16:9",
                  "9:16",
                  "1:1",
                  "4:3",
                  "3:4",
                  "21:9"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "enum"
                }
              },
              {
                "const": "adaptive",
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "adaptive"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "adaptive",
            "description": "Output aspect ratio, or adaptive to follow the input image when supported by the model.",
            "x-evidence": "strong"
          },
          "duration": {
            "anyOf": [
              {
                "const": -1
              },
              {
                "maximum": 15,
                "minimum": 4,
                "type": "integer"
              },
              {
                "type": "null"
              }
            ],
            "default": 5,
            "description": "Video duration in seconds.",
            "x-evidence": "strong"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (passthrough escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "execution_expires_after": {
                "default": 172800,
                "description": "Task timeout (seconds), counted from created_at; marked expired on timeout",
                "maximum": 259200,
                "minimum": 3600,
                "type": "integer",
                "x-doc": "https://www.volcengine.com/docs/82379/1520757",
                "x-providers": {
                  "generate": {
                    "to": [
                      "execution_expires_after"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "priority": {
                "default": 0,
                "description": "Execution priority; higher runs earlier (queue-jumping within the same endpoint), FIFO at the same level, does not interrupt running tasks. 2.0 series only, not configurable for flex",
                "maximum": 9,
                "minimum": 0,
                "type": "integer",
                "x-doc": "https://www.volcengine.com/docs/82379/1520757",
                "x-providers": {
                  "generate": {
                    "to": [
                      "priority"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "return_last_frame": {
                "default": false,
                "description": "Return the last-frame image (png, same dimensions, no watermark) for continuous generation",
                "type": "boolean",
                "x-doc": "https://www.volcengine.com/docs/82379/1520757",
                "x-providers": {
                  "generate": {
                    "to": [
                      "return_last_frame"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "safety_identifier": {
                "description": "Unique end-user identifier (ASCII ≤64 chars) for abuse detection; hashing recommended. 2.0 series only",
                "maxLength": 64,
                "pattern": "^[\\x20-\\x7E]*$",
                "type": "string",
                "x-doc": "https://www.volcengine.com/docs/82379/1520757",
                "x-providers": {
                  "generate": {
                    "to": [
                      "safety_identifier"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "tools": {
                "description": "Tools the model can call (object[]); official docs do not expand sub-properties. 2.0 series only",
                "items": {
                  "additionalProperties": false,
                  "properties": {
                    "type": {
                      "enum": [
                        "web_search"
                      ],
                      "type": "string"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "type": "array",
                "x-doc": "https://www.volcengine.com/docs/82379/1520757",
                "x-providers": {
                  "generate": {
                    "to": [
                      "tools"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "watermark": {
                "default": false,
                "description": "true adds an 'AI-generated' watermark in the bottom-right corner",
                "type": "boolean",
                "x-doc": "https://www.volcengine.com/docs/82379/1520757",
                "x-providers": {
                  "generate": {
                    "to": [
                      "watermark"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "frame_images": {
            "allOf": [
              {
                "contains": {
                  "properties": {
                    "frame_type": {
                      "const": "first_frame"
                    }
                  },
                  "required": [
                    "frame_type"
                  ],
                  "type": "object"
                },
                "maxContains": 1,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "frame_type": {
                      "const": "last_frame"
                    }
                  },
                  "required": [
                    "frame_type"
                  ],
                  "type": "object"
                },
                "maxContains": 1,
                "minContains": 0
              }
            ],
            "description": "First/last frame reference images for image-to-video generation.",
            "items": {
              "additionalProperties": false,
              "properties": {
                "frame_type": {
                  "enum": [
                    "first_frame",
                    "last_frame"
                  ],
                  "type": "string"
                },
                "image_url": {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "format": "uri",
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "image_url",
                "frame_type"
              ],
              "type": "object"
            },
            "maxItems": 2,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_first_last_frame",
            "x-evidence": "strong",
            "x-media": {
              "discriminator": "/frame_type",
              "valuePaths": [
                "/image_url/url"
              ],
              "variants": {
                "first_frame": {
                  "kind": "image",
                  "role": "first_frame"
                },
                "last_frame": {
                  "kind": "image",
                  "role": "last_frame"
                }
              }
            },
            "x-media-ref": true
          },
          "generate_audio": {
            "default": true,
            "description": "Whether to generate an audio track.",
            "type": [
              "boolean",
              "null"
            ],
            "x-capability": "supports_audio_gen",
            "x-evidence": "strong"
          },
          "input_references": {
            "allOf": [
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "image_url"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "maxContains": 9,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "video_url"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "maxContains": 3,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "audio_url"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "maxContains": 3,
                "minContains": 0
              }
            ],
            "description": "Guidance media references (image/video/audio) for video generation.",
            "items": {
              "additionalProperties": false,
              "properties": {
                "type": {
                  "enum": [
                    "image_url",
                    "video_url",
                    "audio_url",
                    "file",
                    "link"
                  ],
                  "type": "string"
                },
                "url": {
                  "format": "uri",
                  "type": "string"
                }
              },
              "required": [
                "type",
                "url"
              ],
              "type": "object"
            },
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media": {
              "discriminator": "/type",
              "valuePaths": [
                "/url"
              ],
              "variants": {
                "audio_url": {
                  "kind": "audio",
                  "role": "reference"
                },
                "image_url": {
                  "kind": "image",
                  "role": "reference"
                },
                "video_url": {
                  "kind": "video",
                  "role": "reference"
                }
              }
            },
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "prompt": {
            "description": "Text prompt describing the video to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "resolution": {
            "anyOf": [
              {
                "enum": [
                  "480p",
                  "720p",
                  "1080p",
                  "4K"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "720p",
            "description": "Output resolution tier, not exact pixel dimensions.",
            "x-evidence": "strong"
          },
          "webhook_url": {
            "description": "HTTPS webhook callback URL.",
            "format": "uri",
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "doubao-seedance-2-0-fast-260128",
      "name": "Doubao Seedance 2.0 Fast 260128",
      "description": "Seedance 2.0 fast is a next-generation multimodal video-creation model launched by the Doubao large-model team; it inherits the core features and advantages of Seedance 2.0 and generates content faster.",
      "inputModalities": [
        "text",
        "image",
        "video",
        "audio"
      ],
      "pricingLines": [
        {
          "billable": "generate",
          "unit": "second",
          "cost_usd": 0.055
        },
        {
          "billable": "generate",
          "unit": "second",
          "cost_usd": 0.113
        },
        {
          "billable": "video_reference",
          "unit": "second",
          "cost_usd": 0.124
        },
        {
          "billable": "video_reference",
          "unit": "second",
          "cost_usd": 0.268
        }
      ],
      "schema": {
        "additionalProperties": false,
        "allOf": [
          {
            "not": {
              "properties": {
                "frame_images": {
                  "minItems": 1,
                  "type": "array"
                },
                "input_references": {
                  "minItems": 1,
                  "type": "array"
                }
              },
              "required": [
                "frame_images",
                "input_references"
              ]
            }
          },
          {
            "if": {
              "properties": {
                "frame_images": {
                  "contains": {
                    "properties": {
                      "frame_type": {
                        "const": "last_frame"
                      }
                    },
                    "required": [
                      "frame_type"
                    ],
                    "type": "object"
                  },
                  "minContains": 1,
                  "type": "array"
                }
              },
              "required": [
                "frame_images"
              ]
            },
            "then": {
              "properties": {
                "frame_images": {
                  "contains": {
                    "properties": {
                      "frame_type": {
                        "const": "first_frame"
                      }
                    },
                    "required": [
                      "frame_type"
                    ],
                    "type": "object"
                  },
                  "minContains": 1
                }
              }
            }
          }
        ],
        "properties": {
          "aspect_ratio": {
            "anyOf": [
              {
                "enum": [
                  "16:9",
                  "9:16",
                  "1:1",
                  "4:3",
                  "3:4",
                  "21:9"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "enum"
                }
              },
              {
                "const": "adaptive",
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "adaptive"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "adaptive",
            "description": "Output aspect ratio, or adaptive to follow the input image when supported by the model.",
            "x-evidence": "strong"
          },
          "duration": {
            "anyOf": [
              {
                "const": -1
              },
              {
                "maximum": 15,
                "minimum": 4,
                "type": "integer"
              },
              {
                "type": "null"
              }
            ],
            "default": 5,
            "description": "Video duration in seconds.",
            "x-evidence": "strong"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (passthrough escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "execution_expires_after": {
                "default": 172800,
                "description": "Task timeout (seconds), counted from created_at; marked expired on timeout",
                "maximum": 259200,
                "minimum": 3600,
                "type": "integer",
                "x-doc": "https://www.volcengine.com/docs/82379/1520757",
                "x-providers": {
                  "generate": {
                    "to": [
                      "execution_expires_after"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "priority": {
                "default": 0,
                "description": "Execution priority; higher runs earlier (queue-jumping within the same endpoint), FIFO at the same level, does not interrupt running tasks. 2.0 series only, not configurable for flex",
                "maximum": 9,
                "minimum": 0,
                "type": "integer",
                "x-doc": "https://www.volcengine.com/docs/82379/1520757",
                "x-providers": {
                  "generate": {
                    "to": [
                      "priority"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "return_last_frame": {
                "default": false,
                "description": "Return the last-frame image (png, same dimensions, no watermark) for continuous generation",
                "type": "boolean",
                "x-doc": "https://www.volcengine.com/docs/82379/1520757",
                "x-providers": {
                  "generate": {
                    "to": [
                      "return_last_frame"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "safety_identifier": {
                "description": "Unique end-user identifier (ASCII ≤64 chars) for abuse detection; hashing recommended. 2.0 series only",
                "maxLength": 64,
                "pattern": "^[\\x20-\\x7E]*$",
                "type": "string",
                "x-doc": "https://www.volcengine.com/docs/82379/1520757",
                "x-providers": {
                  "generate": {
                    "to": [
                      "safety_identifier"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "tools": {
                "description": "Tools the model can call (object[]); official docs do not expand sub-properties. 2.0 series only",
                "items": {
                  "additionalProperties": false,
                  "properties": {
                    "type": {
                      "enum": [
                        "web_search"
                      ],
                      "type": "string"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "type": "array",
                "x-doc": "https://www.volcengine.com/docs/82379/1520757",
                "x-providers": {
                  "generate": {
                    "to": [
                      "tools"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "watermark": {
                "default": false,
                "description": "true adds an 'AI-generated' watermark in the bottom-right corner",
                "type": "boolean",
                "x-doc": "https://www.volcengine.com/docs/82379/1520757",
                "x-providers": {
                  "generate": {
                    "to": [
                      "watermark"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "frame_images": {
            "allOf": [
              {
                "contains": {
                  "properties": {
                    "frame_type": {
                      "const": "first_frame"
                    }
                  },
                  "required": [
                    "frame_type"
                  ],
                  "type": "object"
                },
                "maxContains": 1,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "frame_type": {
                      "const": "last_frame"
                    }
                  },
                  "required": [
                    "frame_type"
                  ],
                  "type": "object"
                },
                "maxContains": 1,
                "minContains": 0
              }
            ],
            "description": "First/last frame reference images for image-to-video generation.",
            "items": {
              "additionalProperties": false,
              "properties": {
                "frame_type": {
                  "enum": [
                    "first_frame",
                    "last_frame"
                  ],
                  "type": "string"
                },
                "image_url": {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "format": "uri",
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "image_url",
                "frame_type"
              ],
              "type": "object"
            },
            "maxItems": 2,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_first_last_frame",
            "x-evidence": "strong",
            "x-media": {
              "discriminator": "/frame_type",
              "valuePaths": [
                "/image_url/url"
              ],
              "variants": {
                "first_frame": {
                  "kind": "image",
                  "role": "first_frame"
                },
                "last_frame": {
                  "kind": "image",
                  "role": "last_frame"
                }
              }
            },
            "x-media-ref": true
          },
          "generate_audio": {
            "default": true,
            "description": "Whether to generate an audio track.",
            "type": [
              "boolean",
              "null"
            ],
            "x-capability": "supports_audio_gen",
            "x-evidence": "strong"
          },
          "input_references": {
            "allOf": [
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "image_url"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "maxContains": 9,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "video_url"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "maxContains": 3,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "audio_url"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "maxContains": 3,
                "minContains": 0
              }
            ],
            "description": "Guidance media references (image/video/audio) for video generation.",
            "items": {
              "additionalProperties": false,
              "properties": {
                "type": {
                  "enum": [
                    "image_url",
                    "video_url",
                    "audio_url",
                    "file",
                    "link"
                  ],
                  "type": "string"
                },
                "url": {
                  "format": "uri",
                  "type": "string"
                }
              },
              "required": [
                "type",
                "url"
              ],
              "type": "object"
            },
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media": {
              "discriminator": "/type",
              "valuePaths": [
                "/url"
              ],
              "variants": {
                "audio_url": {
                  "kind": "audio",
                  "role": "reference"
                },
                "image_url": {
                  "kind": "image",
                  "role": "reference"
                },
                "video_url": {
                  "kind": "video",
                  "role": "reference"
                }
              }
            },
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "prompt": {
            "description": "Text prompt describing the video to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "resolution": {
            "anyOf": [
              {
                "enum": [
                  "480p",
                  "720p"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "720p",
            "description": "Output resolution tier, not exact pixel dimensions.",
            "x-evidence": "strong"
          },
          "webhook_url": {
            "description": "HTTPS webhook callback URL.",
            "format": "uri",
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "doubao-seedance-2-0-mini-260615",
      "name": "Doubao Seedance 2.0 Mini 260615",
      "description": "Seedance 2.0 mini is a next-generation, cost-effective video generation model launched to address broader video-generation needs. While maintaining competitive performance, it brings video-generation capabilities to lower barriers to entry, more frequent use, and more scalable/large-scale application scenarios.",
      "inputModalities": [
        "text",
        "image",
        "video",
        "audio"
      ],
      "pricingLines": [
        {
          "billable": "generate",
          "unit": "second",
          "cost_usd": 0.0344
        },
        {
          "billable": "generate",
          "unit": "second",
          "cost_usd": 0.0706
        },
        {
          "billable": "video_reference",
          "unit": "second",
          "cost_usd": 0.0775
        },
        {
          "billable": "video_reference",
          "unit": "second",
          "cost_usd": 0.1675
        }
      ],
      "schema": {
        "additionalProperties": false,
        "allOf": [
          {
            "not": {
              "properties": {
                "frame_images": {
                  "minItems": 1,
                  "type": "array"
                },
                "input_references": {
                  "minItems": 1,
                  "type": "array"
                }
              },
              "required": [
                "frame_images",
                "input_references"
              ]
            }
          },
          {
            "if": {
              "properties": {
                "frame_images": {
                  "contains": {
                    "properties": {
                      "frame_type": {
                        "const": "last_frame"
                      }
                    },
                    "required": [
                      "frame_type"
                    ],
                    "type": "object"
                  },
                  "minContains": 1,
                  "type": "array"
                }
              },
              "required": [
                "frame_images"
              ]
            },
            "then": {
              "properties": {
                "frame_images": {
                  "contains": {
                    "properties": {
                      "frame_type": {
                        "const": "first_frame"
                      }
                    },
                    "required": [
                      "frame_type"
                    ],
                    "type": "object"
                  },
                  "minContains": 1
                }
              }
            }
          }
        ],
        "properties": {
          "aspect_ratio": {
            "anyOf": [
              {
                "enum": [
                  "16:9",
                  "9:16",
                  "1:1",
                  "4:3",
                  "3:4",
                  "21:9"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "enum"
                }
              },
              {
                "const": "adaptive",
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "adaptive"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "adaptive",
            "description": "Output aspect ratio, or adaptive to follow the input image when supported by the model.",
            "x-evidence": "strong"
          },
          "duration": {
            "anyOf": [
              {
                "const": -1
              },
              {
                "maximum": 15,
                "minimum": 4,
                "type": "integer"
              },
              {
                "type": "null"
              }
            ],
            "default": 5,
            "description": "Video duration in seconds.",
            "x-evidence": "strong"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (passthrough escape hatch; equivalent to OpenRouter provider).",
            "properties": {
              "execution_expires_after": {
                "default": 172800,
                "description": "Task timeout (seconds), counted from created_at; marked expired on timeout",
                "maximum": 259200,
                "minimum": 3600,
                "type": "integer",
                "x-doc": "https://www.volcengine.com/docs/82379/1520757",
                "x-providers": {
                  "generate": {
                    "to": [
                      "execution_expires_after"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "priority": {
                "default": 0,
                "description": "Execution priority; higher runs earlier (queue-jumping within the same endpoint), FIFO at the same level, does not interrupt running tasks. 2.0 series only, not configurable for flex",
                "maximum": 9,
                "minimum": 0,
                "type": "integer",
                "x-doc": "https://www.volcengine.com/docs/82379/1520757",
                "x-providers": {
                  "generate": {
                    "to": [
                      "priority"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "return_last_frame": {
                "default": false,
                "description": "Return the last-frame image (png, same dimensions, no watermark) for continuous generation",
                "type": "boolean",
                "x-doc": "https://www.volcengine.com/docs/82379/1520757",
                "x-providers": {
                  "generate": {
                    "to": [
                      "return_last_frame"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "safety_identifier": {
                "description": "Unique end-user identifier (ASCII ≤64 chars) for abuse detection; hashing recommended. 2.0 series only",
                "maxLength": 64,
                "pattern": "^[\\x20-\\x7E]*$",
                "type": "string",
                "x-doc": "https://www.volcengine.com/docs/82379/1520757",
                "x-providers": {
                  "generate": {
                    "to": [
                      "safety_identifier"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "tools": {
                "description": "Tools the model can call (object[]); official docs do not expand sub-properties. 2.0 series only",
                "items": {
                  "additionalProperties": false,
                  "properties": {
                    "type": {
                      "enum": [
                        "web_search"
                      ],
                      "type": "string"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "type": "array",
                "x-doc": "https://www.volcengine.com/docs/82379/1520757",
                "x-providers": {
                  "generate": {
                    "to": [
                      "tools"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              },
              "watermark": {
                "default": false,
                "description": "true adds an 'AI-generated' watermark in the bottom-right corner",
                "type": "boolean",
                "x-doc": "https://www.volcengine.com/docs/82379/1520757",
                "x-providers": {
                  "generate": {
                    "to": [
                      "watermark"
                    ]
                  }
                },
                "x-providers-default": "drop",
                "x-source-op": "generate",
                "x-vendor-field": true
              }
            },
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "frame_images": {
            "allOf": [
              {
                "contains": {
                  "properties": {
                    "frame_type": {
                      "const": "first_frame"
                    }
                  },
                  "required": [
                    "frame_type"
                  ],
                  "type": "object"
                },
                "maxContains": 1,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "frame_type": {
                      "const": "last_frame"
                    }
                  },
                  "required": [
                    "frame_type"
                  ],
                  "type": "object"
                },
                "maxContains": 1,
                "minContains": 0
              }
            ],
            "description": "First/last frame reference images for image-to-video generation.",
            "items": {
              "additionalProperties": false,
              "properties": {
                "frame_type": {
                  "enum": [
                    "first_frame",
                    "last_frame"
                  ],
                  "type": "string"
                },
                "image_url": {
                  "additionalProperties": false,
                  "properties": {
                    "url": {
                      "format": "uri",
                      "type": "string"
                    }
                  },
                  "required": [
                    "url"
                  ],
                  "type": "object"
                }
              },
              "required": [
                "image_url",
                "frame_type"
              ],
              "type": "object"
            },
            "maxItems": 2,
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_first_last_frame",
            "x-evidence": "strong",
            "x-media": {
              "discriminator": "/frame_type",
              "valuePaths": [
                "/image_url/url"
              ],
              "variants": {
                "first_frame": {
                  "kind": "image",
                  "role": "first_frame"
                },
                "last_frame": {
                  "kind": "image",
                  "role": "last_frame"
                }
              }
            },
            "x-media-ref": true
          },
          "generate_audio": {
            "default": true,
            "description": "Whether to generate an audio track.",
            "type": [
              "boolean",
              "null"
            ],
            "x-capability": "supports_audio_gen",
            "x-evidence": "strong"
          },
          "input_references": {
            "allOf": [
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "image_url"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "maxContains": 9,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "video_url"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "maxContains": 3,
                "minContains": 0
              },
              {
                "contains": {
                  "properties": {
                    "type": {
                      "const": "audio_url"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "type": "object"
                },
                "maxContains": 3,
                "minContains": 0
              }
            ],
            "description": "Guidance media references (image/video/audio) for video generation.",
            "items": {
              "additionalProperties": false,
              "properties": {
                "type": {
                  "enum": [
                    "image_url",
                    "video_url",
                    "audio_url",
                    "file",
                    "link"
                  ],
                  "type": "string"
                },
                "url": {
                  "format": "uri",
                  "type": "string"
                }
              },
              "required": [
                "type",
                "url"
              ],
              "type": "object"
            },
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media": {
              "discriminator": "/type",
              "valuePaths": [
                "/url"
              ],
              "variants": {
                "audio_url": {
                  "kind": "audio",
                  "role": "reference"
                },
                "image_url": {
                  "kind": "image",
                  "role": "reference"
                },
                "video_url": {
                  "kind": "video",
                  "role": "reference"
                }
              }
            },
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "prompt": {
            "description": "Text prompt describing the video to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "resolution": {
            "anyOf": [
              {
                "enum": [
                  "480p",
                  "720p"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "720p",
            "description": "Output resolution tier, not exact pixel dimensions.",
            "x-evidence": "strong"
          },
          "webhook_url": {
            "description": "HTTPS webhook callback URL.",
            "format": "uri",
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    },
    {
      "id": "meta-muse-video-2",
      "name": "Meta Muse Video 2",
      "description": "",
      "inputModalities": [],
      "pricingLines": [
        {
          "billable": "upstream_cost",
          "unit": "usd",
          "cost_usd": 1.1
        }
      ],
      "schema": {
        "additionalProperties": false,
        "properties": {
          "aspect_ratio": {
            "anyOf": [
              {
                "enum": [
                  "16:9",
                  "9:16",
                  "4:3",
                  "3:4",
                  "1:1",
                  "21:9"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "aspect_ratio",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "16:9",
            "description": "Output aspect ratio, or adaptive to follow the input image when supported by the model.",
            "x-evidence": "strong"
          },
          "duration": {
            "anyOf": [
              {
                "const": 4
              },
              {
                "const": 5
              },
              {
                "const": 6
              },
              {
                "const": 7
              },
              {
                "const": 8
              },
              {
                "const": 9
              },
              {
                "const": 10
              },
              {
                "const": 11
              },
              {
                "const": 12
              },
              {
                "const": 13
              },
              {
                "const": 14
              },
              {
                "const": 15
              },
              {
                "const": 16
              },
              {
                "const": 17
              },
              {
                "const": 18
              },
              {
                "const": 19
              },
              {
                "const": 20
              },
              {
                "const": 21
              },
              {
                "const": 22
              },
              {
                "const": 23
              },
              {
                "const": 24
              },
              {
                "const": 25
              },
              {
                "const": 26
              },
              {
                "const": 27
              },
              {
                "const": 28
              },
              {
                "const": 29
              },
              {
                "const": 30
              },
              {
                "type": "null"
              }
            ],
            "default": 10,
            "description": "Video duration in seconds.",
            "x-evidence": "strong"
          },
          "extra": {
            "additionalProperties": false,
            "description": "Vendor-specific long-tail parameter passthrough (passthrough escape hatch; equivalent to OpenRouter provider).",
            "properties": {},
            "type": [
              "object",
              "null"
            ],
            "x-evidence": "strong"
          },
          "generate_audio": {
            "default": true,
            "description": "Whether to generate an audio track.",
            "enum": [
              true,
              null
            ],
            "type": [
              "boolean",
              "null"
            ],
            "x-capability": "supports_audio_gen",
            "x-evidence": "strong"
          },
          "input_references": {
            "description": "Guidance media references (image/video/audio) for video generation.",
            "items": {
              "additionalProperties": false,
              "properties": {
                "type": {
                  "enum": [
                    "image_url",
                    "video_url",
                    "audio_url"
                  ],
                  "type": "string"
                },
                "url": {
                  "format": "uri",
                  "type": "string"
                }
              },
              "required": [
                "type",
                "url"
              ],
              "type": "object"
            },
            "type": [
              "array",
              "null"
            ],
            "x-capability": "supports_image_input",
            "x-evidence": "strong",
            "x-media": {
              "discriminator": "/type",
              "valuePaths": [
                "/url"
              ],
              "variants": {
                "audio_url": {
                  "kind": "audio",
                  "role": "reference"
                },
                "image_url": {
                  "kind": "image",
                  "role": "reference"
                },
                "video_url": {
                  "kind": "video",
                  "role": "reference"
                }
              }
            },
            "x-media-ref": true
          },
          "model": {
            "description": "Model name.",
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "prompt": {
            "description": "Text prompt describing the video to generate.",
            "minLength": 1,
            "type": "string",
            "x-evidence": "strong",
            "x-skeleton": true
          },
          "resolution": {
            "anyOf": [
              {
                "enum": [
                  "720p"
                ],
                "type": "string",
                "x-sizing": {
                  "kind": "resolution",
                  "mode": "enum"
                }
              },
              {
                "type": "null"
              }
            ],
            "default": "720p",
            "description": "Output resolution tier, not exact pixel dimensions.",
            "x-evidence": "strong"
          },
          "webhook_url": {
            "description": "HTTPS webhook callback URL.",
            "format": "uri",
            "type": [
              "string",
              "null"
            ],
            "x-evidence": "strong"
          }
        },
        "required": [
          "model",
          "prompt"
        ],
        "type": "object"
      }
    }
  ]
};
