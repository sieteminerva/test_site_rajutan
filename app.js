import { ComponentRegistry, DOMRenderer, AioApp } from "@aio-ui/core";
import { HashRouter } from "@aio-ui/router";
import { HttpService } from "@aio-ui/http-service";
import { AnimationsService } from "@aio-ui/animations";

/** Generated from preset.json — edit the preset, not this file. */
const PRESET = {
  "id": "uji-g70b-rajutan-com",
  "presetSchema": 1,
  "engine": {
    "range": "^0.3.3",
    "resolved": "0.3.3"
  },
  "model": "gallery",
  "theme": "default",
  "site": {
    "name": "uji-g70b-rajutan.com",
    "locale": "id",
    "tagline": "Rajutan tangan dari perajin desa, dibuat dengan ketekunan dan kehangatan.",
    "seo": {
      "title": "Uji G70 Rajutan",
      "description": "Galeri rajutan tangan karya perajin desa Bandung. Setiap helai membawa cerita ketekunan dan kehangatan karya lokal.",
      "keywords": [
        "rajutan tangan",
        "galeri rajutan",
        "perajin desa",
        "rajutan Bandung",
        "kriya lokal"
      ]
    }
  },
  "pages": [
    {
      "id": "home",
      "route": "/",
      "content": {
        "main#beranda": {
          "content": {
            "section#hero": {
              "content": {
                "div.hero-inner": {
                  "content": {
                    "p.eyebrow": {
                      "content": "Rajutan Tangan Bandung"
                    },
                    "h1.title": {
                      "content": "Setiap Helai Membawa Cerita",
                      "attrs": {
                        "animation": "fade-in"
                      }
                    },
                    "p.description": {
                      "content": "Galeri rajutan tangan yang merayakan ketekunan dan kehangatan karya lokal. Kami menghubungkan perajin desa dengan Anda yang menghargai karya buatan tangan."
                    },
                    "div.actions": {
                      "content": {
                        "a.btn-primary": {
                          "content": "Lihat Karya",
                          "attrs": {
                            "href": "/karya"
                          }
                        },
                        "a.btn-secondary": {
                          "content": "Kenali Kami",
                          "attrs": {
                            "href": "/tentang"
                          }
                        }
                      }
                    }
                  }
                }
              }
            },
            "section#tentang-singkat": {
              "content": {
                "h2": {
                  "content": "Tentang Uji G70"
                },
                "p": {
                  "content": "Uji G70 Studio lahir dari kecintaan pada rajutan tangan. Kami bekerja bersama perajin desa di Jawa Barat, memastikan setiap karya dibuat dengan ketekunan dan diberi ruang untuk dikenal lebih luas."
                },
                "a": {
                  "content": "Baca cerita lengkapnya",
                  "attrs": {
                    "href": "/tentang"
                  }
                }
              }
            },
            "section#karya-pilihan": {
              "content": {
                "h2": {
                  "content": "Karya Pilihan"
                },
                "p": {
                  "content": "Beberapa rajutan tangan yang baru selesai dikerjakan perajin kami."
                },
                "div#karya-grid": {
                  "builder": "grid",
                  "content": {
                    "div.card": {
                      "content": {
                        "h3": {
                          "content": "Selimut Bayi"
                        },
                        "p": {
                          "content": "Benang katun lembut, aman untuk kulit sensitif."
                        }
                      }
                    }
                  }
                },
                "a": {
                  "content": "Lihat semua karya",
                  "attrs": {
                    "href": "/karya"
                  }
                }
              }
            },
            "section#kontak-ajakan": {
              "content": {
                "h2": {
                  "content": "Ingin Memesan atau Berdiskusi?"
                },
                "p": {
                  "content": "Ceritakan kebutuhan Anda, kami bantu carikan rajutan yang tepat."
                },
                "a.btn-primary": {
                  "content": "Hubungi Kami",
                  "attrs": {
                    "href": "/tentang#kontak"
                  }
                }
              }
            }
          }
        }
      }
    },
    {
      "id": "karya",
      "route": "/karya",
      "content": {
        "main#karya": {
          "content": {
            "section#daftar-karya": {
              "content": {
                "h1": {
                  "content": "Galeri Karya"
                },
                "p": {
                  "content": "Kumpulan rajutan tangan dari perajin desa yang bekerja bersama Uji G70 Studio."
                },
                "div#karya-grid": {
                  "builder": "grid",
                  "content": {
                    "div.card": {
                      "content": {
                        "h2": {
                          "content": "Bantal Sofa Rajut"
                        },
                        "p": {
                          "content": "Sarung bantal bertekstur, mudah dilepas dan dicuci."
                        }
                      }
                    }
                  }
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
        "main#karya-detail": {
          "content": {
            "section#detail": {
              "content": {
                "h1": {
                  "content": "Syal Rajut Hangat"
                },
                "p": {
                  "content": "Hubungi kami untuk ketersediaan warna dan waktu pengerjaan."
                },
                "h2": {
                  "content": "Pesan Karya Ini"
                },
                "ul": {
                  "content": {
                    "li": {
                      "content": "Keringkan dengan cara dibentangkan, hindari mesin pengering."
                    }
                  }
                },
                "a.btn-primary": {
                  "content": "Hubungi Kami",
                  "attrs": {
                    "href": "/tentang#kontak"
                  }
                }
              }
            }
          }
        }
      }
    },
    {
      "id": "tentang",
      "route": "/tentang",
      "content": {
        "main#tentang": {
          "content": {
            "section#cerita": {
              "content": {
                "h1": {
                  "content": "Tentang Uji G70"
                },
                "p": {
                  "content": "Kami bekerja bersama perajin di Jawa Barat, memastikan karya mereka mendapat ruang dan apresiasi yang pantas."
                }
              }
            },
            "section#kontak": {
              "content": {
                "h2": {
                  "content": "Alamat Studio"
                },
                "p": {
                  "content": "Email: g70@example.com"
                },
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
                            "placeholder": "alamat@email.com"
                          },
                          {
                            "type": "textarea",
                            "id": "message",
                            "label": "Pesan",
                            "placeholder": "Ceritakan kebutuhan Anda"
                          }
                        ]
                      }
                    ]
                  }
                }
              }
            }
          }
        }
      }
    }
  ],
  "data": [
    {
      "id": "site",
      "sheet": "site",
      "endpoint": "https://script.google.com/macros/s/AKfycbxBcd3ba_HZedmGFELhgKqqQN5DAwpOZtwgL-BX_oPpRTEmTYHqE1n6AL5YD1VAoL7l/exec",
      "params": {
        "apiKey": "CMSvgk4prdy2t1mhbqv"
      }
    },
    {
      "id": "content",
      "sheet": "content",
      "endpoint": "https://script.google.com/macros/s/AKfycbxBcd3ba_HZedmGFELhgKqqQN5DAwpOZtwgL-BX_oPpRTEmTYHqE1n6AL5YD1VAoL7l/exec",
      "params": {
        "apiKey": "CMSvgk4prdy2t1mhbqv"
      }
    },
    {
      "id": "homepage_hero",
      "sheet": "homepage_hero",
      "endpoint": "https://script.google.com/macros/s/AKfycbxBcd3ba_HZedmGFELhgKqqQN5DAwpOZtwgL-BX_oPpRTEmTYHqE1n6AL5YD1VAoL7l/exec",
      "params": {
        "apiKey": "CMSvgk4prdy2t1mhbqv"
      }
    },
    {
      "id": "homepage_about",
      "sheet": "homepage_about",
      "endpoint": "https://script.google.com/macros/s/AKfycbxBcd3ba_HZedmGFELhgKqqQN5DAwpOZtwgL-BX_oPpRTEmTYHqE1n6AL5YD1VAoL7l/exec",
      "params": {
        "apiKey": "CMSvgk4prdy2t1mhbqv"
      }
    },
    {
      "id": "homepage_benefits",
      "sheet": "homepage_benefits",
      "endpoint": "https://script.google.com/macros/s/AKfycbxBcd3ba_HZedmGFELhgKqqQN5DAwpOZtwgL-BX_oPpRTEmTYHqE1n6AL5YD1VAoL7l/exec",
      "params": {
        "apiKey": "CMSvgk4prdy2t1mhbqv"
      }
    },
    {
      "id": "homepage_faq",
      "sheet": "homepage_faq",
      "endpoint": "https://script.google.com/macros/s/AKfycbxBcd3ba_HZedmGFELhgKqqQN5DAwpOZtwgL-BX_oPpRTEmTYHqE1n6AL5YD1VAoL7l/exec",
      "params": {
        "apiKey": "CMSvgk4prdy2t1mhbqv"
      }
    },
    {
      "id": "homepage_cta",
      "sheet": "homepage_cta",
      "endpoint": "https://script.google.com/macros/s/AKfycbxBcd3ba_HZedmGFELhgKqqQN5DAwpOZtwgL-BX_oPpRTEmTYHqE1n6AL5YD1VAoL7l/exec",
      "params": {
        "apiKey": "CMSvgk4prdy2t1mhbqv"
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
        "Eyebrow": "Rajutan Tangan Bandung",
        "Title": "Setiap Helai Membawa Cerita",
        "Description": "Galeri rajutan tangan yang merayakan ketekunan dan kehangatan karya lokal. Kami menghubungkan perajin desa dengan Anda yang menghargai karya buatan tangan.",
        "Image": "Rajutan tangan perajin desa",
        "CTA Label": "Lihat Karya",
        "CTA URL": "/karya"
      },
      "about": {
        "Title": "Tentang Uji G70",
        "Description": "Uji G70 Studio lahir dari kecintaan pada rajutan tangan. Kami bekerja bersama perajin desa di Jawa Barat, memastikan setiap karya dibuat dengan ketekunan dan diberi ruang untuk dikenal lebih luas.",
        "Image": "Perajin merajut di rumah"
      },
      "benefits": [
        {
          "Title": "Dibuat Tangan",
          "Description": "Setiap karya dikerjakan tangan, bukan mesin, sehingga punya karakter unik.",
          "Image": "Tangan merajut"
        },
        {
          "Title": "Perajin Desa",
          "Description": "Kami bekerja langsung dengan perajin desa dan memberi upah yang adil.",
          "Image": "Perajin desa"
        },
        {
          "Title": "Bahan Alami",
          "Description": "Wol dan katun pilihan yang nyaman dipakai sehari-hari.",
          "Image": "Gulungan benang"
        }
      ],
      "faq": [
        {
          "Title": "Berapa lama waktu pengerjaan?",
          "Description": "Tergantung kerumitan, umumnya satu hingga tiga minggu."
        },
        {
          "Title": "Bisa pesan warna khusus?",
          "Description": "Bisa, hubungi kami untuk ketersediaan benang dan warna."
        },
        {
          "Title": "Apakah bisa dikirim ke luar kota?",
          "Description": "Ya, kami mengirim ke seluruh Indonesia melalui jasa ekspedisi."
        }
      ],
      "cta": {
        "Title": "Ingin Memesan atau Berdiskusi?",
        "Description": "Ceritakan kebutuhan Anda, kami bantu carikan rajutan yang tepat.",
        "CTA Label": "Hubungi Kami",
        "CTA URL": "/tentang#kontak"
      }
    }
  },
  "wizard": {
    "answers": {
      "confirmation": true,
      "web-type": "gallery",
      "web-name": "uji-g70b-rajutan.com",
      "web-reason": "Galeri rajutan tangan yang merayakan ketekunan dan kehangatan karya lokal. Setiap helai membawa cerita perajin desa yang layak dikenal lebih luas.",
      "web-author": "Uji G70",
      "contact-email": "g70@example.com",
      "contact-company": "Uji G70 Studio",
      "address-jalan": "Jl. Rajut No. 7",
      "address-kota": "Bandung",
      "address-propinsi": "Jawa Barat"
    },
    "generatedAt": "2026-12-10T16:23:36.726Z"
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
  "@aio-ui/http-service": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/http-service.js"),
  "@aio-ui/input": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.3/input.js"),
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
registry.register("form", (data) => { const payload = data?.content ?? data; return { path: "@aio-ui/form", export: "FormBuilder", config: payload?.config, schema: payload?.schema ?? payload, modules: [{ id: "input", path: "@aio-ui/form", export: "inputFormAdapter" }, { id: "message", path: "@aio-ui/message", export: "messageFormAdapter" }, { id: "validation", path: "@aio-ui/form/validation-adapter", export: "validationFormAdapter" }] }; });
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
