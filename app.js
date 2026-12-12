import { ComponentRegistry, DOMRenderer, AioApp } from "@aio-ui/core";
import { HashRouter } from "@aio-ui/router";
import { AnimationsService } from "@aio-ui/animations";

/** Generated from preset.json — edit the preset, not this file. */
const PRESET = {
  "id": "ronarajutan-com",
  "presetSchema": 1,
  "engine": {
    "range": "^0.3.3",
    "resolved": "0.3.3"
  },
  "model": "gallery",
  "theme": "default",
  "site": {
    "name": "ronarajutan.com",
    "locale": "id",
    "tagline": "Rajutan tangan dari Margahayu, Bekasi — benang katun lokal, pewarna alami, dibuat satu per satu.",
    "seo": {
      "title": "Rona Rajutan Studio",
      "description": "Tas, syal, dan hiasan dinding rajutan tangan dari benang katun lokal dan pewarna alami. Pesanan 7–14 hari, kelas merajut gratis tiap Sabtu.",
      "keywords": [
        "rajutan tangan",
        "tas rajutan",
        "syal wol merino",
        "macrame",
        "hiasan dinding",
        "Bekasi",
        "kerajinan lokal"
      ]
    }
  },
  "pages": [
    {
      "id": "home",
      "route": "/",
      "content": {
        "main#home": {
          "content": [
            {
              "section#hero": {
                "content": [
                  {
                    "p.eyebrow": {
                      "content": "Rona Rajutan Studio · Margahayu, Bekasi"
                    }
                  },
                  {
                    "h1.title": {
                      "content": "Rajutan tangan yang tumbuh pelan, dipakai lama",
                      "attrs": {
                        "animation": "fade-in"
                      }
                    }
                  },
                  {
                    "p.description": {
                      "content": "Setiap tas, syal, dan hiasan dinding dirajut tangan satu per satu memakai benang katun lokal dan pewarna alami. Pesanan dikerjakan dalam 7 sampai 14 hari."
                    }
                  },
                  {
                    "div.actions": {
                      "content": [
                        {
                          "a.button": {
                            "content": "Lihat Karya",
                            "attrs": {
                              "href": "/karya"
                            }
                          }
                        },
                        {
                          "a.button.secondary": {
                            "content": "Pesan Sekarang",
                            "attrs": {
                              "href": "/tentang"
                            }
                          }
                        }
                      ]
                    }
                  }
                ]
              }
            },
            {
              "section#about": {
                "content": [
                  {
                    "h2": {
                      "content": "Dirajut di rumah, dikerjakan dengan tangan"
                    }
                  },
                  {
                    "p": {
                      "content": "Rona Rajutan dimulai dari kebiasaan merajut di sore hari di Margahayu Raya. Kini setiap pesanan dikerjakan langsung oleh Nadia Prameswari dengan jarum dan tali pilihan, bukan mesin."
                    }
                  },
                  {
                    "p": {
                      "content": "Kami memakai benang katun lokal dan pewarna alami dari kulit bawang serta daun indigo, sehingga warna tiap benda sedikit berbeda — dan itu yang membuatnya istimewa."
                    }
                  }
                ]
              }
            },
            {
              "section#benefits": {
                "content": [
                  {
                    "h2": {
                      "content": "Kenapa memilih rajutan tangan"
                    }
                  },
                  {
                    "div#benefit-grid": {
                      "builder": "grid",
                      "content": [
                        {
                          "div.benefit": {
                            "content": [
                              {
                                "h3": {
                                  "content": "Benang katun lokal"
                                }
                              },
                              {
                                "p": {
                                  "content": "Bahan yang adem, kuat, dan ramah kulit, dipilih langsung dari pemasok di Jawa."
                                }
                              }
                            ]
                          }
                        },
                        {
                          "div.benefit": {
                            "content": [
                              {
                                "h3": {
                                  "content": "Pewarna alami"
                                }
                              },
                              {
                                "p": {
                                  "content": "Kulit bawang dan daun indigo memberi gradasi lembut yang tidak sama pada tiap benda."
                                }
                              }
                            ]
                          }
                        },
                        {
                          "div.benefit": {
                            "content": [
                              {
                                "h3": {
                                  "content": "Dikerjakan 7–14 hari"
                                }
                              },
                              {
                                "p": {
                                  "content": "Setiap pesanan dibuat setelah dipesan, tanpa stok massal dan tanpa sisa berlebih."
                                }
                              }
                            ]
                          }
                        },
                        {
                          "div.benefit": {
                            "content": [
                              {
                                "h3": {
                                  "content": "Kelas merajut gratis"
                                }
                              },
                              {
                                "p": {
                                  "content": "Setiap Sabtu pagi kami membuka kelas merajut gratis di studio untuk siapa saja."
                                }
                              }
                            ]
                          }
                        }
                      ]
                    }
                  }
                ]
              }
            },
            {
              "section#cta": {
                "content": [
                  {
                    "h2": {
                      "content": "Punya warna atau ukuran sendiri?"
                    }
                  },
                  {
                    "p": {
                      "content": "Ceritakan kebutuhanmu — kami bantu pilih benang, warna alami, dan ukuran yang pas."
                    }
                  },
                  {
                    "a.button": {
                      "content": "Hubungi Studio",
                      "attrs": {
                        "href": "/tentang"
                      }
                    }
                  }
                ]
              }
            }
          ]
        }
      }
    },
    {
      "id": "karya",
      "route": "/karya",
      "content": {
        "main#karya": {
          "content": [
            {
              "section#intro": {
                "content": [
                  {
                    "h1": {
                      "content": "Karya Rajutan"
                    }
                  },
                  {
                    "p": {
                      "content": "Tas, syal, dan hiasan dinding yang sedang dan pernah dikerjakan di studio. Setiap benda dibuat satu per satu, jadi jumlahnya terbatas."
                    }
                  }
                ]
              }
            },
            {
              "section#gallery": {
                "content": [
                  {
                    "div#karya-grid": {
                      "builder": "grid",
                      "content": [
                        {
                          "article.karya": {
                            "content": [
                              {
                                "img": {
                                  "attrs": {
                                    "src": "https://placehold.co/300x300/4f3274/2d8afc?text=Tote%20Sore",
                                    "alt": "Tote Sore — katun organik"
                                  }
                                }
                              },
                              {
                                "h2": {
                                  "content": "Tote Sore — katun organik"
                                }
                              },
                              {
                                "p": {
                                  "content": "Tas tote rajutan tangan dari benang katun organik, motif anyaman ganda, muat laptop 14 inci dan botol minum."
                                }
                              },
                              {
                                "a": {
                                  "content": "Lihat detail",
                                  "attrs": {
                                    "href": "/karya/tote-sore-katun-organik"
                                  }
                                }
                              }
                            ]
                          }
                        },
                        {
                          "article.karya": {
                            "content": [
                              {
                                "img": {
                                  "attrs": {
                                    "src": "https://placehold.co/300x300/4f3274/f6b2ff?text=Syal%20Pagi",
                                    "alt": "Syal Pagi — wol merino"
                                  }
                                }
                              },
                              {
                                "h2": {
                                  "content": "Syal Pagi — wol merino"
                                }
                              },
                              {
                                "p": {
                                  "content": "Syal lebar dari wol merino halus, diwarnai kulit bawang dan daun indigo, lembut dan tidak gatal di leher."
                                }
                              },
                              {
                                "a": {
                                  "content": "Lihat detail",
                                  "attrs": {
                                    "href": "/karya/syal-pagi-wol-merino"
                                  }
                                }
                              }
                            ]
                          }
                        },
                        {
                          "article.karya": {
                            "content": [
                              {
                                "img": {
                                  "attrs": {
                                    "src": "https://placehold.co/300x300/4f3274/c9b7ff?text=Macrame%20Tenang",
                                    "alt": "Macramé Dinding Tenang"
                                  }
                                }
                              },
                              {
                                "h2": {
                                  "content": "Macramé Dinding Tenang"
                                }
                              },
                              {
                                "p": {
                                  "content": "Hiasan dinding macramé 60 x 90 cm dari tali katun, pola gelombang tenang untuk ruang kerja atau kamar."
                                }
                              },
                              {
                                "a": {
                                  "content": "Lihat detail",
                                  "attrs": {
                                    "href": "/karya/macrame-dinding-tenang"
                                  }
                                }
                              }
                            ]
                          }
                        }
                      ]
                    }
                  }
                ]
              }
            }
          ]
        }
      }
    },
    {
      "id": "karya-detail",
      "route": "/karya/:slug",
      "content": {
        "main#karya-detail": {
          "content": [
            {
              "article#detail": {
                "content": [
                  {
                    "p.eyebrow": {
                      "content": "Karya Rajutan Tangan"
                    }
                  },
                  {
                    "h1": {
                      "content": "Tote Sore — katun organik"
                    }
                  },
                  {
                    "img": {
                      "attrs": {
                        "src": "https://placehold.co/300x300/4f3274/2d8afc?text=Tote%20Sore",
                        "alt": "Tote Sore — katun organik"
                      }
                    }
                  },
                  {
                    "p": {
                      "content": "Tas tote rajutan tangan dari benang katun organik, motif anyaman ganda, muat laptop 14 inci dan botol minum."
                    }
                  },
                  {
                    "p": {
                      "content": "Dirajut satu per satu selama tiga hari dengan jarum 4 mm dan benang katun organik. Bagian dalam dilapisi kanvas tebal dan satu saku zip untuk dompet serta kunci. Setiap tas datang dengan kantong kain yang dijahit dari sisa benang produksi."
                    }
                  },
                  {
                    "p": {
                      "content": "Kategori: Tas · Dirajut oleh Nadia Prameswari"
                    }
                  },
                  {
                    "a.button": {
                      "content": "Tanya atau Pesan",
                      "attrs": {
                        "href": "/tentang"
                      }
                    }
                  }
                ]
              }
            }
          ]
        }
      }
    },
    {
      "id": "tentang",
      "route": "/tentang",
      "content": {
        "main#tentang": {
          "content": [
            {
              "section#story": {
                "content": [
                  {
                    "h1": {
                      "content": "Tentang Rona Rajutan"
                    }
                  },
                  {
                    "p": {
                      "content": "Setiap tas, syal, dan hiasan dinding di Rona Rajutan dirajut tangan satu per satu di Margahayu, Bekasi. Kami memakai benang katun lokal dan pewarna alami, mengerjakan pesanan dalam 7 sampai 14 hari, serta membuka kelas merajut gratis setiap Sabtu pagi."
                    }
                  },
                  {
                    "p": {
                      "content": "Studio ini dijalankan oleh Nadia Prameswari, yang masih merajut setiap pesanan dengan tangan."
                    }
                  }
                ]
              }
            },
            {
              "section#contact": {
                "content": [
                  {
                    "h2": {
                      "content": "Hubungi Studio"
                    }
                  },
                  {
                    "p": {
                      "content": "Kirim pesan untuk pesanan khusus, pertanyaan bahan, atau pendaftaran kelas merajut Sabtu."
                    }
                  },
                  {
                    "ul.contact-list": {
                      "content": [
                        {
                          "li": {
                            "content": "Email: halo@ronarajutan.com"
                          }
                        },
                        {
                          "li": {
                            "content": "Alamat: Jl. Margahayu Raya No. 12, Margahayu, Bekasi 17113"
                          }
                        },
                        {
                          "li": {
                            "content": "Kelas merajut gratis: setiap Sabtu pagi"
                          }
                        }
                      ]
                    }
                  },
                  {
                    "div#contact-form": {
                      "builder": "form",
                      "content": {
                        "config": {
                          "id": "contact",
                          "multistep": false
                        },
                        "schema": [
                          {
                            "id": "person",
                            "title": "Data Diri",
                            "group": [
                              {
                                "type": "text",
                                "id": "name",
                                "label": "Nama",
                                "placeholder": "Nama lengkap"
                              },
                              {
                                "type": "email",
                                "id": "email",
                                "label": "Email",
                                "placeholder": "nama@email.com"
                              },
                              {
                                "type": "tel",
                                "id": "phone",
                                "label": "Nomor WhatsApp",
                                "placeholder": "08xx xxxx xxxx"
                              }
                            ]
                          },
                          {
                            "id": "pesan",
                            "title": "Pesan",
                            "group": [
                              {
                                "type": "select",
                                "id": "topik",
                                "label": "Topik",
                                "options": [
                                  "Pesanan khusus",
                                  "Pertanyaan bahan",
                                  "Kelas merajut",
                                  "Lainnya"
                                ]
                              },
                              {
                                "type": "textarea",
                                "id": "message",
                                "label": "Pesan",
                                "placeholder": "Ceritakan kebutuhanmu"
                              }
                            ]
                          }
                        ]
                      }
                    }
                  }
                ]
              }
            }
          ]
        }
      }
    }
  ],
  "homepage": {
    "blueprint": {
      "id": "home",
      "route": "/",
      "sections": [
        {
          "id": "hero",
          "variant": "hero.split",
          "source": {
            "table": "homepage:hero",
            "sheetName": "homepage_hero"
          },
          "slots": {
            "eyebrow": "Eyebrow",
            "title": "Title",
            "description": "Description",
            "media": "Image",
            "actions": {
              "label": "CTA Label",
              "url": "CTA URL"
            }
          }
        },
        {
          "id": "about",
          "variant": "content.image-right",
          "source": {
            "table": "homepage:about",
            "sheetName": "homepage_about"
          },
          "slots": {
            "title": "Title",
            "description": "Description",
            "media": "Image"
          }
        },
        {
          "id": "benefits",
          "variant": "collection.grid",
          "source": {
            "table": "homepage:benefits",
            "sheetName": "homepage_benefits",
            "orderBy": "Order",
            "filter": {
              "Published": true
            }
          },
          "slots": {
            "title": "Title",
            "description": "Description",
            "media": "Image"
          }
        },
        {
          "id": "faq",
          "variant": "collection.accordion",
          "source": {
            "table": "homepage:faq",
            "sheetName": "homepage_faq",
            "orderBy": "Order",
            "filter": {
              "Published": true
            }
          },
          "slots": {
            "title": "Title",
            "description": "Description"
          }
        },
        {
          "id": "cta",
          "variant": "cta.banner",
          "source": {
            "table": "homepage:cta",
            "sheetName": "homepage_cta"
          },
          "slots": {
            "title": "Title",
            "description": "Description",
            "actions": {
              "label": "CTA Label",
              "url": "CTA URL"
            }
          }
        }
      ]
    },
    "content": {
      "hero": {
        "Eyebrow": "Rona Rajutan Studio · Margahayu, Bekasi",
        "Title": "Rajutan tangan yang tumbuh pelan, dipakai lama",
        "Description": "Setiap tas, syal, dan hiasan dinding dirajut tangan satu per satu memakai benang katun lokal dan pewarna alami. Pesanan dikerjakan dalam 7 sampai 14 hari.",
        "Image": "https://placehold.co/600x600/4f3274/2d8afc?text=Rona%20Rajutan",
        "CTA Label": "Lihat Karya",
        "CTA URL": "/karya"
      },
      "about": {
        "Title": "Dirajut di rumah, dikerjakan dengan tangan",
        "Description": "Rona Rajutan dimulai dari kebiasaan merajut di sore hari di Margahayu Raya. Kini setiap pesanan dikerjakan langsung oleh Nadia Prameswari dengan jarum dan tali pilihan, bukan mesin.",
        "Image": "https://placehold.co/600x600/4f3274/c9b7ff?text=Studio%20Rajut"
      },
      "benefits": [
        {
          "Title": "Benang katun lokal",
          "Description": "Bahan yang adem, kuat, dan ramah kulit, dipilih langsung dari pemasok di Jawa."
        },
        {
          "Title": "Pewarna alami",
          "Description": "Kulit bawang dan daun indigo memberi gradasi lembut yang tidak sama pada tiap benda."
        },
        {
          "Title": "Dikerjakan 7–14 hari",
          "Description": "Setiap pesanan dibuat setelah dipesan, tanpa stok massal dan tanpa sisa berlebih."
        },
        {
          "Title": "Kelas merajut gratis",
          "Description": "Setiap Sabtu pagi kami membuka kelas merajut gratis di studio untuk siapa saja."
        }
      ],
      "faq": [
        {
          "Title": "Berapa lama pesanan dibuat?",
          "Description": "Pesanan dikerjakan 7 sampai 14 hari kerja setelah warna dan ukuran disepakati."
        },
        {
          "Title": "Bisa memilih warna sendiri?",
          "Description": "Bisa. Kami menawarkan pewarna alami dari kulit bawang dan daun indigo, dengan hasil gradasi yang khas."
        },
        {
          "Title": "Apakah ada kelas merajut?",
          "Description": "Ada, gratis setiap Sabtu pagi di studio Margahayu Raya. Cukup kirim pesan untuk mendaftar."
        },
        {
          "Title": "Bagaimana cara memesan?",
          "Description": "Kirim pesan lewat formulir kontak atau email halo@ronarajutan.com, lalu kami balas dengan pilihan bahan dan estimasi."
        }
      ],
      "cta": {
        "Title": "Punya warna atau ukuran sendiri?",
        "Description": "Ceritakan kebutuhanmu — kami bantu pilih benang, warna alami, dan ukuran yang pas.",
        "CTA Label": "Hubungi Studio",
        "CTA URL": "/tentang"
      }
    }
  },
  "wizard": {
    "answers": {
      "web-type": "gallery",
      "web-name": "ronarajutan.com",
      "web-reason": "Setiap tas, syal, dan hiasan dinding di Rona Rajutan dirajut tangan satu per satu di Margahayu, Bekasi. Kami memakai benang katun lokal dan pewarna alami, mengerjakan pesanan dalam 7 sampai 14 hari, serta membuka kelas merajut gratis setiap Sabtu pagi.",
      "web-author": "Nadia Prameswari",
      "contact-email": "halo@ronarajutan.com",
      "contact-company": "Rona Rajutan Studio",
      "address-jalan": "Jl. Margahayu Raya No. 12",
      "address-propinsi": "12",
      "address-kota": "172",
      "address-kecamatan": "1969",
      "address-kelurahan": "28482",
      "address-kodepos": "17113",
      "confirmation": true,
      "detail-product": [
        {
          "title": "Tote Sore — katun organik",
          "slug": "tote-sore-katun-organik",
          "summary": "Tas tote rajutan tangan dari benang katun organik, motif anyaman ganda, muat laptop 14 inci dan botol minum.",
          "body": "Dirajut satu per satu selama tiga hari dengan jarum 4 mm dan benang katun organik. Bagian dalam dilapisi kanvas tebal dan satu saku zip untuk dompet serta kunci. Setiap tas datang dengan kantong kain yang dijahit dari sisa benang produksi.",
          "thumbnail": "https://placehold.co/300x300/4f3274/2d8afc?text=Tote%20Sore",
          "largeCover": "https://placehold.co/300x300/4f3274/2d8afc?text=Tote%20Sore",
          "date": "Sat Oct 10 2026",
          "category": "Tas",
          "likes": 128,
          "author": "Nadia Prameswari",
          "key": "-P0QJc2x98RrXB-DbJy3"
        },
        {
          "title": "Syal Pagi — wol merino",
          "slug": "syal-pagi-wol-merino",
          "summary": "Syal lebar dari wol merino halus, diwarnai kulit bawang dan daun indigo, lembut dan tidak gatal di leher.",
          "body": "Wol merino dipilin dobel lalu dirajut dengan pola rusuk agar lentur dan hangat tanpa berat. Pewarnaan alami dari kulit bawang dan daun indigo menghasilkan gradasi berbeda pada setiap syal. Cuci tangan dengan sabun lembut, keringkan di tempat teduh.",
          "thumbnail": "https://placehold.co/300x300/4f3274/f6b2ff?text=Syal%20Pagi",
          "largeCover": "https://placehold.co/300x300/4f3274/f6b2ff?text=Syal%20Pagi",
          "date": "Sun Nov 02 2026",
          "category": "Syal",
          "likes": 96,
          "author": "Nadia Prameswari",
          "key": "-P0QJc2y32oKdhrsXX0n"
        },
        {
          "title": "Macramé Dinding Tenang",
          "slug": "macrame-dinding-tenang",
          "summary": "Hiasan dinding macramé 60 x 90 cm dari tali katun, pola gelombang tenang untuk ruang kerja atau kamar.",
          "body": "Dikerjakan dengan simpul persegi dan simpul gordin, digantung pada dowel kayu jati sisa produksi mebel. Tinggi 90 cm dan lebar 60 cm, cocok untuk dinding di atas meja kerja atau kepala tempat tidur. Tersedia warna krem, terakota, dan hijau zaitun.",
          "thumbnail": "https://placehold.co/300x300/4f3274/c9b7ff?text=Macrame%20Tenang",
          "largeCover": "https://placehold.co/300x300/4f3274/c9b7ff?text=Macrame%20Tenang",
          "date": "Sat Nov 28 2026",
          "category": "Dekorasi",
          "likes": 154,
          "author": "Nadia Prameswari",
          "key": "-P0QJc2y_GjdNYWmeEQu"
        }
      ]
    },
    "generatedAt": "2026-12-12T21:01:24.877Z"
  }
};

function homepageKey(column) {
  const parts = String(column).trim().split(/[^A-Za-z0-9]+/).filter(Boolean);
  return (parts[0] || "").toLowerCase() + parts.slice(1)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join("");
}

function homepageRow(record, column) {
  if (!record || column === undefined || column === null) return "";
  const key = homepageKey(column);
  const value = record[key] !== undefined ? record[key] : record[column];
  return value === undefined || value === null ? "" : value;
}

function homepageRecords(homepage, id) {
  const raw = homepage.content ? homepage.content[id] : undefined;
  if (Array.isArray(raw)) return raw.filter((record) => record && typeof record === "object");
  return raw && typeof raw === "object" ? [raw] : [];
}

function homepageItemNodes(slots, record) {
  const item = {};
  Object.keys(slots).forEach((slot) => {
    if (slot === "actions") {
      item["a.action"] = {
        attrs: { href: homepageRow(record, slots.actions.url) },
        content: homepageRow(record, slots.actions.label),
      };
    } else if (slot === "media") {
      item["img.media"] = { attrs: { src: homepageRow(record, slots[slot]), alt: "", loading: "lazy" } };
    } else if (slot === "title") {
      item["h3.title"] = { content: homepageRow(record, slots[slot]) };
    } else {
      item["p." + slot] = { content: homepageRow(record, slots[slot]) };
    }
  });
  return { "article.item": { content: item } };
}

function homepageItem(variant, slots, record) {
  if (variant === "collection.accordion") {
    return { title: homepageRow(record, slots.title), description: homepageRow(record, slots.description) };
  }
  if (variant === "collection.carousel") {
    return {
      title: homepageRow(record, slots.title),
      desc: homepageRow(record, slots.description),
      image: homepageRow(record, slots.media),
    };
  }
  return homepageItemNodes(slots, record);
}

function homepageSection(section, records) {
  const variant = String(section.variant || "");
  const slots = section.slots || {};
  const collection = variant.indexOf("collection.") === 0;

  if (collection) {
    const builder = variant === "collection.accordion" ? "accordion" : variant === "collection.carousel" ? "carousel" : "";
    if (builder) {
      // "isRoot" makes the component own the section element; without it the renderer
      // keeps an empty host div, because nothing mounts a builder that did not ask.
      const node = { builder: builder, isRoot: true, content: records.map((record) => homepageItem(variant, slots, record)) };
      return {
        key: "div#" + section.id,
        node: node,
        update: (next) => { node.content = next.map((record) => homepageItem(variant, slots, record)); },
      };
    }
    const tag = variant === "collection.list" ? "ul" : "div";
    const node = { content: records.map((record) => homepageItemNodes(slots, record)) };
    return {
      key: tag + "#" + section.id,
      node: node,
      update: (next) => { node.content = next.map((record) => homepageItemNodes(slots, record)); },
    };
  }

  const row = records[0] || {};
  const node = { content: {} };
  const targets = {};

  Object.keys(slots).forEach((slot) => {
    const column = slots[slot];
    if (slot === "actions") {
      const link = {
        attrs: { href: homepageRow(row, column.url) },
        content: homepageRow(row, column.label),
      };
      node.content["div.actions"] = { content: { "a.action": link } };
      targets.actions = link;
    } else if (slot === "media") {
      const image = { attrs: { src: homepageRow(row, column), alt: "", loading: "lazy" } };
      node.content["img.media"] = image;
      targets.media = image;
    } else {
      const tag = slot === "title" ? (section.id === "hero" ? "h1" : "h2") : "p";
      const element = { content: homepageRow(row, column) };
      node.content[tag + "." + slot] = element;
      targets[slot] = element;
    }
  });

  return {
    key: "section#" + section.id,
    node: node,
    update: (next) => {
      const live = next[0] || {};
      Object.keys(targets).forEach((slot) => {
        const column = slots[slot];
        if (slot === "actions") {
          targets.actions.content = homepageRow(live, column.label);
          targets.actions.attrs.href = homepageRow(live, column.url);
        } else if (slot === "media") {
          targets.media.attrs.src = homepageRow(live, column);
        } else {
          targets[slot].content = homepageRow(live, column);
        }
      });
    },
  };
}

function compileHomepage(homepage) {
  const page = {};
  const sections = [];
  ((homepage.blueprint && homepage.blueprint.sections) || []).forEach((section) => {
    const compiled = homepageSection(section, homepageRecords(homepage, section.id));
    page[compiled.key] = compiled.node;
    sections.push({ section: section, update: compiled.update });
  });
  return { page: page, sections: sections };
}

function homepageSelect(section, rows) {
  const source = section.source || {};
  const filter = source.filter || null;
  const isPublished = (value) => value === true || value === 1 || /^(true|1)$/i.test(String(value));

  let selected = rows.filter((row) => !filter || Object.keys(filter).every((column) => {
    if (column === "Published" && filter[column] === true) return isPublished(row.published ?? row.Published);
    return String(homepageRow(row, column)) === String(filter[column]);
  }));

  if (source.orderBy) {
    const index = homepageKey(source.orderBy);
    selected = selected.slice().sort((left, right) => Number(left[index] ?? 0) - Number(right[index] ?? 0));
  }
  return selected;
}

/**
 * True when every cell the record carries repeats its own column title — the CMS
 * answered the header row as data. Measured on the 2026-12-09 live run: the singleton
 * `homepage_hero` table came back as [labels, row] while the collection
 * `homepage_faq` came back clean, and a label row bound as content renders the word
 * "Title" where a hero title belongs.
 *
 * The walk runs over the record's own keys, not the field list: the CMS omits empty
 * cells, so a label row can arrive as a subset of the columns. One unknown or
 * mismatched key means this is content, not a header.
 */
function homepageHeaderRow(record, fields) {
  if (!record || !Array.isArray(fields) || !fields.length) return false;
  const titles = {};
  fields.forEach((field) => {
    const title = field && field.title !== undefined ? field.title : undefined;
    if (title === undefined || title === null || title === "") return;
    titles[homepageKey(title)] = title;
  });
  const keys = Object.keys(record);
  if (!keys.length) return false;
  let matched = 0;
  for (const key of keys) {
    const title = titles[key];
    if (title === undefined) return false;
    if (String(record[key]) !== String(title)) return false;
    matched++;
  }
  return matched > 0;
}

async function homepageHydrate(homepage, source) {
  if (!source || !source.endpoint) return;
  const params = source.params || {};
  const apiKey = params.apiKey ? "&apiKey=" + encodeURIComponent(String(params.apiKey)) : "";

  await Promise.all(homepage.sections.map(async (entry) => {
    const sheetName = entry.section.source.sheetName;
    const url = source.endpoint + "?sheetName=" + encodeURIComponent(sheetName) + "&limit=100" + apiKey;
    try {
      const response = await fetch(url);
      const payload = await response.json();
      if (!payload || payload.success === false || !Array.isArray(payload.data)) return;
      const live = payload.data.filter((record) => !homepageHeaderRow(record, payload.fields));
      const rows = homepageSelect(entry.section, live);
      // An empty source keeps the seed copy: an owner who cleared a table has
      // edited the site, it has not broken it.
      if (rows.length) entry.update(rows);
    } catch (error) {
      console.warn("[homepage]", sheetName, error);
    }
  }));
}


const assets = {
  modules: {
  "@aio-ui/accordion": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/accordion.js"),
  "@aio-ui/animations": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/animations.js"),
  "@aio-ui/base": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/base.js"),
  "@aio-ui/core": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/core.js"),
  "@aio-ui/form": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/form.js"),
  "@aio-ui/form/validation-adapter": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/form/validation-adapter.js"),
  "@aio-ui/grid": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/grid.js"),
  "@aio-ui/input": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/input.js"),
  "@aio-ui/input/dropdown": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/input/dropdown.js"),
  "@aio-ui/message": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/message.js"),
  "@aio-ui/router": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/router.js"),
  "@aio-ui/theme": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/theme.js"),
  "@aio-ui/theme-default": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/theme-default.js")
  },
  // Stylesheets are linked in index.html; the registry reads the same specifiers
  // from the injected links, so this map stays empty on purpose.
  styles: {},
};

const registry = new ComponentRegistry(assets);
registry.register("accordion", () => ({ path: "@aio-ui/accordion" }));
registry.register("form", (data) => { const payload = data?.content ?? data; return { path: "@aio-ui/form", export: "FormBuilder", config: payload?.config, schema: payload?.schema ?? payload, modules: [{ id: "dropdown", path: "@aio-ui/input/dropdown", export: "dropdownInputModule" }, { id: "input", path: "@aio-ui/form", export: "inputFormAdapter" }, { id: "message", path: "@aio-ui/message", export: "messageFormAdapter" }, { id: "validation", path: "@aio-ui/form/validation-adapter", export: "validationFormAdapter" }] }; });
registry.register("grid", () => ({ path: "@aio-ui/grid" }));
registry.register("message", () => ({ path: "@aio-ui/message" }));

const pages = Object.fromEntries(PRESET.pages.map((page) => [page.id, page.content]));

/**
 * The homepage page is the blueprint's page: the compiled AST replaces the hand
 * written one at the same route, so a CMS title edit reaches a node that exists.
 * Hydration starts here and is awaited before the first render; a slow or failed
 * source keeps the seed copy already compiled above.
 */
const homepage = compileHomepage(PRESET.homepage);
PRESET.pages.forEach((page) => {
  if (page.route === PRESET.homepage.blueprint.route) pages[page.id] = homepage.page;
});
const homepageReady = homepageHydrate(homepage, (PRESET.data || [])[0]);


/**
 * One page definition per route. A node's "builder" names the component the node IS —
 * it is not a dependency list, and a component mounted from an onCreated hook is
 * invisible to a content walk, so each page declares what it needs in "requires".
 * The page tree itself stays in source.pages; the definition owns the route contract.
 *
 * Plain JavaScript on purpose: this file is served to a browser as-is, so no "import type"
 * and no type annotation may appear here — both are syntax errors at runtime.
 */
const pageDefinitions = [
  {
    "route": "home",
    "requires": [
      "accordion",
      "grid"
    ]
  },
  {
    "route": "karya",
    "requires": [
      "grid"
    ]
  },
  {
    "route": "karya-detail",
    "requires": []
  },
  {
    "route": "tentang",
    "requires": [
      "form"
    ]
  }
];

/**
 * A node carrying a builder name is either the component itself or a host box.
 *
 * Default: the component OWNS the element. The renderer builds the root for
 * isRoot: true and moves the key's id/classes/attrs onto it, so a generated page
 * carries no empty wrapper div per block. This is the same shape AioApp emits for
 * a page block.
 *
 * isRoot: false asks for a host: the renderer creates the key's element and the
 * bridge below mounts the component inside it. An onCreated hook also keeps the
 * host, because the hook was handed that element and owns its mount.
 */
function mount(owner) {
  if (Array.isArray(owner)) { owner.forEach(mount); return; }
  if (!owner || typeof owner !== "object") return;
  if (typeof owner.builder === "string") {
    if (owner.isRoot !== false && typeof owner.onCreated !== "function") {
      owner.isRoot = true;
      mount(owner.content);
      return;
    }
    const name = owner.builder;
    const host = owner.onCreated;
    owner.onCreated = (el, render, build) => {
      if (typeof host === "function") host(el, render, build);
      const child = build(name, owner);
      if (child && child !== el && !el.contains(child)) el.appendChild(child);
    };
    return;
  }
  for (const value of Object.values(owner)) mount(value);
}
PRESET.pages.forEach((page) => mount(page.content));

const app = new AioApp({
  container: document.querySelector("#app"),
  defaultRoute: PRESET.pages[0]?.id,
  theme: PRESET.theme,
  source: { pages },
});

pageDefinitions.forEach((definition) => app.registerPage(definition));

app
  .registerModule(registry)
  .registerModule(HashRouter)
  .registerModule(DOMRenderer)
  .registerModule(AnimationsService);

/**
 * One preload pass before the first paint.
 *
 * The registry skips a component that is already loading, so two routes rendering
 * close together can build the second route before the first preload resolves — a
 * form then arrives with no modules. The preset already names every word a page
 * needs, so load that closed set once, in one call, before any route renders.
 */
const requiredComponents = [...new Set(pageDefinitions.flatMap((definition) => definition.requires))];
await registry.load(requiredComponents);
await homepageReady;

/**
 * Generated content links by path (/kontak) — that is how a page is named. The app
 * routes on the hash, so a path link would leave the document for a URL a static host
 * does not serve (measured: the router answered #blocked on a generated site). One
 * delegated listener keeps content authored the natural way and still lands on a route.
 */
document.addEventListener("click", (event) => {
  const target = event.target;
  const anchor = target instanceof Element ? target.closest("a[href]") : null;
  if (!anchor) return;
  const href = anchor.getAttribute("href");
  if (!href || !href.startsWith("/") || href.startsWith("//")) return;
  event.preventDefault();
  location.hash = href;
});

await app.render();
