import { ComponentRegistry, DOMRenderer, AioApp } from "@aio-ui/core";
import { HashRouter } from "@aio-ui/router";
import { HttpService } from "@aio-ui/http-service";
import { AnimationsService } from "@aio-ui/animations";

/** Generated from preset.json — edit the preset, not this file. */
const PRESET = {
  "id": "uji-b79-rajutan-com",
  "presetSchema": 1,
  "engine": {
    "range": "^0.3.3",
    "resolved": "0.3.3"
  },
  "model": "gallery",
  "theme": "default",
  "site": {
    "name": "uji-b79-rajutan.com",
    "locale": "id",
    "tagline": "Karya rajut dan tenun tangan berjiwa dari perajin Coblong Bandung.",
    "seo": {
      "title": "Uji B79 Studio - Galeri Rajutan Tangan Bandung",
      "description": "Galeri rajutan dan tenun tangan dari perajin Dago, Coblong, Kota Bandung dengan cerita hangat di balik setiap helai benang.",
      "keywords": [
        "galeri rajut",
        "tenun tangan",
        "kerajinan bandung",
        "rajutan coblong",
        "handmade knit"
      ]
    }
  },
  "pages": [
    {
      "id": "home",
      "route": "/",
      "content": {
        "main#home-page": {
          "content": [
            {
              "div#hero-banner": {
                "builder": "section",
                "content": {
                  "div.hero-inner": {
                    "content": [
                      {
                        "p.eyebrow": {
                          "content": "Karya Autentik Dari Hati"
                        }
                      },
                      {
                        "h1.title": {
                          "content": "Setiap Helai Benang Menyimpan Kisah",
                          "attrs": {
                            "animation": "fade-in"
                          }
                        }
                      },
                      {
                        "p.lead": {
                          "content": "Karya rajut dan tenun tangan dari Coblong, Bandung dengan sentuhan kehangatan tradisi."
                        }
                      },
                      {
                        "a.btn-primary": {
                          "content": "Lihat Galeri",
                          "attrs": {
                            "href": "/karya"
                          }
                        }
                      }
                    ]
                  }
                }
              }
            },
            {
              "div#featured-works": {
                "builder": "section",
                "content": {
                  "div.container": {
                    "content": [
                      {
                        "h2.section-title": {
                          "content": "Karya Unggulan"
                        }
                      },
                      {
                        "div#featured-grid": {
                          "builder": "grid",
                          "content": [
                            {
                              "div.card-preview-1": {
                                "builder": "article",
                                "content": [
                                  {
                                    "h3.item-title": {
                                      "content": "Syal Tenun Dago"
                                    }
                                  },
                                  {
                                    "p.item-desc": {
                                      "content": "Rajutan serat wol alami bertekstur lembut dengan palet warna tanah."
                                    }
                                  }
                                ]
                              }
                            },
                            {
                              "div.card-preview-2": {
                                "builder": "article",
                                "content": [
                                  {
                                    "h3.item-title": {
                                      "content": "Selimut Rajut Kabut Coblong"
                                    }
                                  },
                                  {
                                    "p.item-desc": {
                                      "content": "Tenunan tangan yang hangat, terinspirasi sejuknya udara pagi Bandung."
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
        "main#karya-page": {
          "content": {
            "div#karya-list": {
              "builder": "section",
              "content": {
                "div.container": {
                  "content": [
                    {
                      "h1.page-title": {
                        "content": "Galeri Karya Rajut & Tenun",
                        "attrs": {
                          "animation": "fade-in"
                        }
                      }
                    },
                    {
                      "p.subhead": {
                        "content": "Setiap karya dibuat manual oleh tangan terampil perajin lokal di Coblong, Bandung."
                      }
                    },
                    {
                      "div#grid-karya": {
                        "builder": "grid",
                        "content": [
                          {
                            "div.item-karya-1": {
                              "builder": "article",
                              "content": [
                                {
                                  "h2.title": {
                                    "content": "Syal Tenun Dago"
                                  }
                                },
                                {
                                  "p.desc": {
                                    "content": "Ditenun dengan serat kapas alami bernuansa abu kabut khas pegunungan."
                                  }
                                },
                                {
                                  "a.link": {
                                    "content": "Lihat Cerita & Detail",
                                    "attrs": {
                                      "href": "/karya/syal-tenun-dago"
                                    }
                                  }
                                }
                              ]
                            }
                          },
                          {
                            "div.item-karya-2": {
                              "builder": "article",
                              "content": [
                                {
                                  "h2.title": {
                                    "content": "Selimut Rajut Coblong"
                                  }
                                },
                                {
                                  "p.desc": {
                                    "content": "Pola rajutan tradisional bertekstur tebal menghadirkan kenyamanan istimewa."
                                  }
                                },
                                {
                                  "a.link": {
                                    "content": "Lihat Cerita & Detail",
                                    "attrs": {
                                      "href": "/karya/selimut-rajut-coblong"
                                    }
                                  }
                                }
                              ]
                            }
                          },
                          {
                            "div.item-karya-3": {
                              "builder": "article",
                              "content": [
                                {
                                  "h2.title": {
                                    "content": "Taplak Meja Etnik Bandung"
                                  }
                                },
                                {
                                  "p.desc": {
                                    "content": "Perpaduan aksen tenun geometris dengan warna pewarna alam ramah lingkungan."
                                  }
                                },
                                {
                                  "a.link": {
                                    "content": "Lihat Cerita & Detail",
                                    "attrs": {
                                      "href": "/karya/taplak-meja-etnik-bandung"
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
            }
          }
        }
      }
    },
    {
      "id": "karya-detail",
      "route": "/karya/:slug",
      "content": {
        "main#karya-detail-page": {
          "content": {
            "div#detail-container": {
              "builder": "article",
              "content": [
                {
                  "h1.detail-title": {
                    "content": "Kisah di Balik Karya",
                    "attrs": {
                      "animation": "fade-in"
                    }
                  }
                },
                {
                  "p.detail-intro": {
                    "content": "Setiap helai rajutan melewati proses pemintalan dan perajutan manual selama puluhan jam oleh ibu-ibu perajin Coblong."
                  }
                },
                {
                  "div#detail-spec": {
                    "builder": "section",
                    "content": [
                      {
                        "h2.spec-heading": {
                          "content": "Karakteristik & Material"
                        }
                      },
                      {
                        "p.material": {
                          "content": "Material: Serat benang katun bambu dan wol lokal pilihan dengan pewarna alami."
                        }
                      },
                      {
                        "p.origin": {
                          "content": "Asal: Studio Uji B79, Coblong, Kota Bandung, Jawa Barat."
                        }
                      },
                      {
                        "a.back-btn": {
                          "content": "← Kembali ke Koleksi",
                          "attrs": {
                            "href": "/karya"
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
      }
    },
    {
      "id": "tentang",
      "route": "/tentang",
      "content": {
        "main#about-contact-page": {
          "content": [
            {
              "div#about-us": {
                "builder": "section",
                "content": {
                  "div.about-wrapper": {
                    "content": [
                      {
                        "h1.about-title": {
                          "content": "Tentang Uji B79 Studio",
                          "attrs": {
                            "animation": "fade-in"
                          }
                        }
                      },
                      {
                        "p.story-p1": {
                          "content": "Uji B79 Studio didirikan oleh Uji B79 sebagai wadah kreasi rajutan tangan perajin desa di Bandung. Kami percaya setiap rajutan dan tenunan membawa kehangatan, ketenangan, serta cerita bermakna."
                        }
                      },
                      {
                        "p.address-info": {
                          "content": "Studio kami berlokasi di Jl. Rajut No. 79, Kelurahan Dago, Kecamatan Coblong, Kota Bandung, Jawa Barat (40135)."
                        }
                      }
                    ]
                  }
                }
              }
            },
            {
              "div#contact-section": {
                "builder": "section",
                "content": {
                  "div.contact-container": {
                    "content": [
                      {
                        "h2.contact-heading": {
                          "content": "Hubungi Kami"
                        }
                      },
                      {
                        "p.contact-desc": {
                          "content": "Tertarik dengan karya kami atau ingin berkolaborasi? Kirimkan pesan melalui formulir di bawah ini."
                        }
                      },
                      {
                        "div#contact-form": {
                          "builder": "form",
                          "content": {
                            "config": {
                              "id": "contact-b79",
                              "multistep": false
                            },
                            "schema": [
                              {
                                "id": "pengirim",
                                "title": "Informasi Pengirim",
                                "group": [
                                  {
                                    "type": "text",
                                    "id": "name",
                                    "label": "Nama Lengkap",
                                    "placeholder": "Tuliskan nama Anda"
                                  },
                                  {
                                    "type": "email",
                                    "id": "email",
                                    "label": "Alamat Email",
                                    "placeholder": "nama@domain.com"
                                  },
                                  {
                                    "type": "textarea",
                                    "id": "message",
                                    "label": "Pesan atau Pertanyaan",
                                    "placeholder": "Tuliskan kebutuhan atau pesan Anda untuk studio kami"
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
              }
            }
          ]
        }
      }
    }
  ],
  "data": [
    {
      "id": "site",
      "sheet": "site",
      "endpoint": "https://script.google.com/macros/s/AKfycbyd-VMN3dthTZstk8CrQNJkJUuQKgroV51974v2lJFrurqxLzPOPzTzhkwytHlsvwA/exec",
      "params": {
        "apiKey": "CMSe9qo8nejzkj0v6xx"
      }
    },
    {
      "id": "content",
      "sheet": "content",
      "endpoint": "https://script.google.com/macros/s/AKfycbyd-VMN3dthTZstk8CrQNJkJUuQKgroV51974v2lJFrurqxLzPOPzTzhkwytHlsvwA/exec",
      "params": {
        "apiKey": "CMSe9qo8nejzkj0v6xx"
      }
    },
    {
      "id": "homepage_hero",
      "sheet": "homepage_hero",
      "endpoint": "https://script.google.com/macros/s/AKfycbyd-VMN3dthTZstk8CrQNJkJUuQKgroV51974v2lJFrurqxLzPOPzTzhkwytHlsvwA/exec",
      "params": {
        "apiKey": "CMSe9qo8nejzkj0v6xx"
      }
    },
    {
      "id": "homepage_about",
      "sheet": "homepage_about",
      "endpoint": "https://script.google.com/macros/s/AKfycbyd-VMN3dthTZstk8CrQNJkJUuQKgroV51974v2lJFrurqxLzPOPzTzhkwytHlsvwA/exec",
      "params": {
        "apiKey": "CMSe9qo8nejzkj0v6xx"
      }
    },
    {
      "id": "homepage_faq",
      "sheet": "homepage_faq",
      "endpoint": "https://script.google.com/macros/s/AKfycbyd-VMN3dthTZstk8CrQNJkJUuQKgroV51974v2lJFrurqxLzPOPzTzhkwytHlsvwA/exec",
      "params": {
        "apiKey": "CMSe9qo8nejzkj0v6xx"
      }
    },
    {
      "id": "homepage_cta",
      "sheet": "homepage_cta",
      "endpoint": "https://script.google.com/macros/s/AKfycbyd-VMN3dthTZstk8CrQNJkJUuQKgroV51974v2lJFrurqxLzPOPzTzhkwytHlsvwA/exec",
      "params": {
        "apiKey": "CMSe9qo8nejzkj0v6xx"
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
          "variant": "content.image-left",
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
          "variant": "cta.centered",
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
        "Eyebrow": "Karya Autentik Dari Hati",
        "Title": "Setiap Helai Benang Menyimpan Kisah",
        "Description": "Galeri rajutan dan tenun tangan karya perajin desa Coblong, Bandung, menghadirkan estetika hangat dan dedikasi pada ketelitian tradisional.",
        "Image": "https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=1000&q=80",
        "CTA Label": "Jelajahi Karya",
        "CTA URL": "/karya"
      },
      "about": {
        "Title": "Dedikasi Perajin Bandung",
        "Description": "Uji B79 Studio lahir dari kecintaan pada teknik rajut dan tenun manual. Beralamat di Jl. Rajut No. 79 Coblong, kami merajut setiap benang menjadi karya fungsional penuh makna.",
        "Image": "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=1000&q=80"
      },
      "faq": [
        {
          "Title": "Apakah setiap produk dibuat secara handmade?",
          "Description": "Ya, seluruh karya rajut dan tenun di galeri kami dibuat manual dengan ketelitian tangan perajin lokal di Bandung."
        },
        {
          "Title": "Bisakah memesan karya rajut kustom?",
          "Description": "Kami melayani pesanan kustom untuk motif dan ukuran tertentu melalui formulir kontak atau kunjungan ke studio."
        },
        {
          "Title": "Bagaimana cara merawat kain rajutan tangan?",
          "Description": "Gunakan air dingin dan detergen lembut, cuci dengan tangan tanpa memeras kuat, lalu keringkan di bidang datar."
        }
      ],
      "cta": {
        "Title": "Ingin Melihat Koleksi Lengkap Kami?",
        "Description": "Kunjungi katalog galeri kami atau hubungi studio untuk kolaborasi dan pesanan khusus.",
        "CTA Label": "Lihat Semua Karya",
        "CTA URL": "/karya"
      }
    }
  },
  "wizard": {
    "answers": {
      "confirmation": true,
      "web-type": "gallery",
      "web-name": "uji-b79-rajutan.com",
      "web-reason": "Galeri rajutan tangan dari perajin desa Bandung yang menjual karya rajut dan tenun dengan cerita di balik setiap helainya.",
      "web-author": "Uji B79",
      "contact-email": "b79@example.com",
      "contact-company": "Uji B79 Studio",
      "address-jalan": "Jl. Rajut No. 79",
      "address-propinsi": 9,
      "address-propinsiName": "Jawa Barat",
      "address-kota": 78,
      "address-kotaName": "Kota Bandung",
      "address-kecamatan": 1080,
      "address-kecamatanName": "Coblong",
      "address-kelurahan": 13974,
      "address-kelurahanName": "Dago",
      "address-kodepos": "40135"
    },
    "generatedAt": "2026-12-11T16:24:46.356Z"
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
  "@aio-ui/article": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/article.js"),
  "@aio-ui/base": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/base.js"),
  "@aio-ui/core": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/core.js"),
  "@aio-ui/form": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/form.js"),
  "@aio-ui/form/validation-adapter": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/form/validation-adapter.js"),
  "@aio-ui/grid": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/grid.js"),
  "@aio-ui/http-service": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/http-service.js"),
  "@aio-ui/input": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/input.js"),
  "@aio-ui/message": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/message.js"),
  "@aio-ui/router": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/router.js"),
  "@aio-ui/section": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/section.js"),
  "@aio-ui/theme": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/theme.js"),
  "@aio-ui/theme-default": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/theme-default.js")
  },
  // Stylesheets are linked in index.html; the registry reads the same specifiers
  // from the injected links, so this map stays empty on purpose.
  styles: {},
};

const registry = new ComponentRegistry(assets);
registry.register("accordion", () => ({ path: "@aio-ui/accordion" }));
registry.register("article", () => ({ path: "@aio-ui/article" }));
registry.register("form", (data) => { const payload = data?.content ?? data; return { path: "@aio-ui/form", export: "FormBuilder", config: payload?.config, schema: payload?.schema ?? payload, modules: [{ id: "input", path: "@aio-ui/form", export: "inputFormAdapter" }, { id: "message", path: "@aio-ui/message", export: "messageFormAdapter" }, { id: "validation", path: "@aio-ui/form/validation-adapter", export: "validationFormAdapter" }] }; });
registry.register("grid", () => ({ path: "@aio-ui/grid" }));
registry.register("message", () => ({ path: "@aio-ui/message" }));
registry.register("section", () => ({ path: "@aio-ui/section" }));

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
      "article",
      "grid",
      "section"
    ]
  },
  {
    "route": "karya",
    "requires": [
      "article",
      "grid",
      "section"
    ]
  },
  {
    "route": "karya-detail",
    "requires": [
      "article",
      "section"
    ]
  },
  {
    "route": "tentang",
    "requires": [
      "form",
      "section"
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
  .registerModule(HttpService, { url: PRESET.data[0].endpoint, cacheEnabled: true })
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
