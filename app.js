import { ComponentRegistry, DOMRenderer, AioApp } from "@aio-ui/core";
import { HashRouter } from "@aio-ui/router";
import { HttpService } from "@aio-ui/http-service";
import { AnimationsService } from "@aio-ui/animations";

/** Generated from preset.json — edit the preset, not this file. */
const PRESET = {
  "id": "rona-rajutan-com",
  "presetSchema": 1,
  "engine": {
    "range": "^0.3.3",
    "resolved": "0.3.3"
  },
  "model": "profile",
  "theme": "default",
  "site": {
    "name": "rona-rajutan.com",
    "locale": "id",
    "tagline": "Menghadirkan kehangatan anyaman tradisi ke ruang modern minimalis.",
    "seo": {
      "title": "Rona Rajutan — Anyaman Tradisi untuk Ruang Modern",
      "description": "Rona Rajutan menghadirkan karya rajutan dan anyaman tradisi yang hangat untuk hunian modern minimalis. Pesan karya custom atau kunjungi studio kami.",
      "keywords": [
        "rajutan",
        "anyaman",
        "kriya tangan",
        "dekorasi rumah",
        "rona rajutan",
        "rajutan custom"
      ]
    }
  },
  "pages": [
    {
      "id": "home",
      "route": "/",
      "content": {
        "main#beranda": {
          "content": [
            {
              "section#hero": {
                "content": [
                  {
                    "p.eyebrow": {
                      "content": "Kriya Tangan Sejak Tradisi"
                    }
                  },
                  {
                    "h1.title": {
                      "content": "Kehangatan Anyaman Tradisi untuk Ruang Modern Anda",
                      "attrs": {
                        "animation": "fade-in"
                      }
                    }
                  },
                  {
                    "p.description": {
                      "content": "Rona Rajutan merangkai benang dan serat alami menjadi karya yang membawa rasa hangat, tenang, dan personal ke setiap sudut rumah."
                    }
                  },
                  {
                    "div.actions": {
                      "content": [
                        {
                          "a.button": {
                            "content": "Lihat Karya",
                            "attrs": {
                              "href": "/portofolio"
                            }
                          }
                        },
                        {
                          "a.button.secondary": {
                            "content": "Hubungi Kami",
                            "attrs": {
                              "href": "/kontak"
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
              "section#tentang": {
                "content": [
                  {
                    "h2": {
                      "content": "Tentang Rona Rajutan"
                    }
                  },
                  {
                    "p": {
                      "content": "Berawal dari kecintaan pada anyaman tradisi, kami mengolah teknik turun-temurun menjadi karya yang relevan bagi gaya hidup modern. Setiap helai dikerjakan dengan tangan, sehingga tidak ada dua karya yang benar-benar sama."
                    }
                  },
                  {
                    "p": {
                      "content": "Kami percaya benda yang dibuat dengan sabar akan menghadirkan ketenangan bagi penghuninya."
                    }
                  }
                ]
              }
            },
            {
              "section#layanan": {
                "content": [
                  {
                    "h2": {
                      "content": "Yang Kami Kerjakan"
                    }
                  },
                  {
                    "div#layanan-grid": {
                      "builder": "grid",
                      "content": [
                        {
                          "div.card": {
                            "content": [
                              {
                                "h3": {
                                  "content": "Rajutan Custom"
                                }
                              },
                              {
                                "p": {
                                  "content": "Selimut, syal, dan sarung bantal yang dibuat sesuai ukuran, warna, dan cerita Anda."
                                }
                              }
                            ]
                          }
                        },
                        {
                          "div.card": {
                            "content": [
                              {
                                "h3": {
                                  "content": "Dekorasi Anyaman"
                                }
                              },
                              {
                                "p": {
                                  "content": "Keranjang, lampu gantung, dan aksen dinding dari serat alami pilihan."
                                }
                              }
                            ]
                          }
                        },
                        {
                          "div.card": {
                            "content": [
                              {
                                "h3": {
                                  "content": "Koleksi Hadiah"
                                }
                              },
                              {
                                "p": {
                                  "content": "Paket hadiah rajutan untuk momen istimewa, lengkap dengan kartu pesan."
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
              "section#portofolio": {
                "content": [
                  {
                    "h2": {
                      "content": "Karya Pilihan"
                    }
                  },
                  {
                    "p": {
                      "content": "Sebagian karya yang telah kami selesaikan untuk pelanggan dan mitra."
                    }
                  },
                  {
                    "div#karya-grid": {
                      "builder": "grid",
                      "content": [
                        {
                          "article.card": {
                            "content": [
                              {
                                "img": {
                                  "attrs": {
                                    "src": "https://placehold.co/300x300/4f3274/2d8afc?text=Architecto patruus auctor.",
                                    "alt": "Architecto patruus auctor."
                                  }
                                }
                              },
                              {
                                "h3": {
                                  "content": "Architecto patruus auctor."
                                }
                              },
                              {
                                "p": {
                                  "content": "Thalassinus arbustum distinctio amor censura cito quidem virga tersus curo centum coruscus arbustum victus amoveo reiciendis carus stillicidium admitto infit paulatim."
                                }
                              }
                            ]
                          }
                        },
                        {
                          "article.card": {
                            "content": [
                              {
                                "img": {
                                  "attrs": {
                                    "src": "https://placehold.co/300x300/4f3274/f6b2ff?text=Omnis sequi deorsum tutamen clementia.",
                                    "alt": "Omnis sequi deorsum tutamen clementia."
                                  }
                                }
                              },
                              {
                                "h3": {
                                  "content": "Omnis sequi deorsum tutamen clementia."
                                }
                              },
                              {
                                "p": {
                                  "content": "Tepidus vestrum distinctio adhaero urbs pauper tricesimus sol veritatis viduo cumque varius delectatio ea ea acerbitas adnuo audax carmen denuncio adsum tyrannus depopulo."
                                }
                              }
                            ]
                          }
                        },
                        {
                          "article.card": {
                            "content": [
                              {
                                "img": {
                                  "attrs": {
                                    "src": "https://placehold.co/300x300/4f3274/c9b7ff?text=Cumque benigne iste.",
                                    "alt": "Cumque benigne iste."
                                  }
                                }
                              },
                              {
                                "h3": {
                                  "content": "Cumque benigne iste."
                                }
                              },
                              {
                                "p": {
                                  "content": "Truculenter civis conicio stipes cultellus blanditiis quidem alienus vallum communis amissio alioqui strues addo minima adinventitias acerbitas labore adflicto."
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
                      "content": "Punya Ide Karya Sendiri?"
                    }
                  },
                  {
                    "p": {
                      "content": "Ceritakan warna, ukuran, dan suasana yang Anda inginkan. Kami akan membantu mewujudkannya."
                    }
                  },
                  {
                    "a.button": {
                      "content": "Mulai Percakapan",
                      "attrs": {
                        "href": "/kontak"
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
      "id": "layanan",
      "route": "/layanan",
      "content": {
        "main#layanan": {
          "content": [
            {
              "section#intro": {
                "content": [
                  {
                    "h1": {
                      "content": "Layanan Rona Rajutan"
                    }
                  },
                  {
                    "p": {
                      "content": "Dari rajutan custom hingga dekorasi anyaman, kami mengerjakan setiap pesanan dengan tangan dan perhatian pada detail."
                    }
                  }
                ]
              }
            },
            {
              "section#daftar-layanan": {
                "content": [
                  {
                    "h2": {
                      "content": "Pilihan Layanan"
                    }
                  },
                  {
                    "div#layanan-list": {
                      "builder": "accordion",
                      "content": [
                        {
                          "div.item": {
                            "content": [
                              {
                                "h3": {
                                  "content": "Rajutan Custom"
                                }
                              },
                              {
                                "p": {
                                  "content": "Selimut, syal, sarung bantal, dan pakaian rajutan yang dibuat sesuai ukuran dan warna pilihan Anda. Proses konsultasi dimulai dari diskusi bahan hingga pengiriman."
                                }
                              }
                            ]
                          }
                        },
                        {
                          "div.item": {
                            "content": [
                              {
                                "h3": {
                                  "content": "Dekorasi Anyaman"
                                }
                              },
                              {
                                "p": {
                                  "content": "Keranjang, lampu gantung, dan aksen dinding dari serat alami. Cocok untuk hunian minimalis yang ingin sentuhan hangat."
                                }
                              }
                            ]
                          }
                        },
                        {
                          "div.item": {
                            "content": [
                              {
                                "h3": {
                                  "content": "Koleksi Hadiah"
                                }
                              },
                              {
                                "p": {
                                  "content": "Paket hadiah rajutan untuk pernikahan, kelahiran, dan momen istimewa lainnya, lengkap dengan kartu pesan tulisan tangan."
                                }
                              }
                            ]
                          }
                        },
                        {
                          "div.item": {
                            "content": [
                              {
                                "h3": {
                                  "content": "Konsultasi Interior"
                                }
                              },
                              {
                                "p": {
                                  "content": "Bantuan memilih karya rajutan dan anyaman yang sesuai dengan palet warna serta tata ruang Anda."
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
              "section#proses": {
                "content": [
                  {
                    "h2": {
                      "content": "Cara Kami Bekerja"
                    }
                  },
                  {
                    "ol": {
                      "content": [
                        {
                          "li": {
                            "content": "Diskusi kebutuhan dan suasana yang diinginkan."
                          }
                        },
                        {
                          "li": {
                            "content": "Pemilihan bahan dan penetapan rancangan."
                          }
                        },
                        {
                          "li": {
                            "content": "Pengerjaan dengan tangan oleh perajin kami."
                          }
                        },
                        {
                          "li": {
                            "content": "Pemeriksaan akhir dan pengiriman."
                          }
                        }
                      ]
                    }
                  }
                ]
              }
            },
            {
              "section#cta-layanan": {
                "content": [
                  {
                    "h2": {
                      "content": "Siap Memulai?"
                    }
                  },
                  {
                    "p": {
                      "content": "Hubungi kami untuk membicarakan pesanan Anda."
                    }
                  },
                  {
                    "a.button": {
                      "content": "Hubungi Kami",
                      "attrs": {
                        "href": "/kontak"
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
      "id": "portofolio",
      "route": "/portofolio",
      "content": {
        "main#portofolio": {
          "content": [
            {
              "section#intro": {
                "content": [
                  {
                    "h1": {
                      "content": "Portofolio Karya"
                    }
                  },
                  {
                    "p": {
                      "content": "Kumpulan karya rajutan dan anyaman yang telah kami kerjakan untuk pelanggan, mitra, dan ruang publik."
                    }
                  }
                ]
              }
            },
            {
              "section#karya": {
                "content": [
                  {
                    "h2": {
                      "content": "Karya Terbaru"
                    }
                  },
                  {
                    "div#karya-grid": {
                      "builder": "grid",
                      "content": [
                        {
                          "article.card": {
                            "content": [
                              {
                                "img": {
                                  "attrs": {
                                    "src": "https://placehold.co/300x300/4f3274/2d8afc?text=Architecto patruus auctor.",
                                    "alt": "Architecto patruus auctor."
                                  }
                                }
                              },
                              {
                                "h3": {
                                  "content": "Architecto patruus auctor."
                                }
                              },
                              {
                                "p": {
                                  "content": "Thalassinus arbustum distinctio amor censura cito quidem virga tersus curo centum coruscus arbustum victus amoveo reiciendis carus stillicidium admitto infit paulatim."
                                }
                              },
                              {
                                "p.meta": {
                                  "content": "Renungan · Jayeng Pratama"
                                }
                              }
                            ]
                          }
                        },
                        {
                          "article.card": {
                            "content": [
                              {
                                "img": {
                                  "attrs": {
                                    "src": "https://placehold.co/300x300/4f3274/f6b2ff?text=Omnis sequi deorsum tutamen clementia.",
                                    "alt": "Omnis sequi deorsum tutamen clementia."
                                  }
                                }
                              },
                              {
                                "h3": {
                                  "content": "Omnis sequi deorsum tutamen clementia."
                                }
                              },
                              {
                                "p": {
                                  "content": "Tepidus vestrum distinctio adhaero urbs pauper tricesimus sol veritatis viduo cumque varius delectatio ea ea acerbitas adnuo audax carmen denuncio adsum tyrannus depopulo."
                                }
                              },
                              {
                                "p.meta": {
                                  "content": "Kotbah · Edison Rahardian"
                                }
                              }
                            ]
                          }
                        },
                        {
                          "article.card": {
                            "content": [
                              {
                                "img": {
                                  "attrs": {
                                    "src": "https://placehold.co/300x300/4f3274/c9b7ff?text=Cumque benigne iste.",
                                    "alt": "Cumque benigne iste."
                                  }
                                }
                              },
                              {
                                "h3": {
                                  "content": "Cumque benigne iste."
                                }
                              },
                              {
                                "p": {
                                  "content": "Truculenter civis conicio stipes cultellus blanditiis quidem alienus vallum communis amissio alioqui strues addo minima adinventitias acerbitas labore adflicto."
                                }
                              },
                              {
                                "p.meta": {
                                  "content": "Renungan Harian · Latika Mahestri"
                                }
                              }
                            ]
                          }
                        },
                        {
                          "article.card": {
                            "content": [
                              {
                                "img": {
                                  "attrs": {
                                    "src": "https://placehold.co/300x300/4f3274/ac68ff?text=Agnitio virga theatrum.",
                                    "alt": "Agnitio virga theatrum."
                                  }
                                }
                              },
                              {
                                "h3": {
                                  "content": "Agnitio virga theatrum."
                                }
                              },
                              {
                                "p": {
                                  "content": "Appono suscipio calco aliquam eius tardus odit spectaculum tremo tantum vado audeo cum succedo cui tabula desipio vero cado."
                                }
                              },
                              {
                                "p.meta": {
                                  "content": "Inspirasi · Winarno Banawa"
                                }
                              }
                            ]
                          }
                        },
                        {
                          "article.card": {
                            "content": [
                              {
                                "img": {
                                  "attrs": {
                                    "src": "https://placehold.co/300x300/4f3274/ff3700?text=Cupio textus utrum asper.",
                                    "alt": "Cupio textus utrum asper."
                                  }
                                }
                              },
                              {
                                "h3": {
                                  "content": "Cupio textus utrum asper."
                                }
                              },
                              {
                                "p": {
                                  "content": "Ascisco callide aut considero crastinus paens adfectus cerno adfero cupio magnam carmen calco capitulus verus usitas stultus."
                                }
                              },
                              {
                                "p.meta": {
                                  "content": "Kesaksian · Caket Caket Prasasta"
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
              "section#cta-portofolio": {
                "content": [
                  {
                    "h2": {
                      "content": "Ingin Karya Serupa?"
                    }
                  },
                  {
                    "p": {
                      "content": "Kami senang membantu mewujudkan karya yang sesuai dengan ruang Anda."
                    }
                  },
                  {
                    "a.button": {
                      "content": "Hubungi Kami",
                      "attrs": {
                        "href": "/kontak"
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
      "id": "kontak",
      "route": "/kontak",
      "content": {
        "main#kontak": {
          "content": [
            {
              "section#intro": {
                "content": [
                  {
                    "h1": {
                      "content": "Hubungi Rona Rajutan"
                    }
                  },
                  {
                    "p": {
                      "content": "Sampaikan kebutuhan Anda melalui formulir di bawah atau datang langsung ke studio kami."
                    }
                  }
                ]
              }
            },
            {
              "section#info": {
                "content": [
                  {
                    "h2": {
                      "content": "Informasi Kontak"
                    }
                  },
                  {
                    "ul": {
                      "content": [
                        {
                          "li": {
                            "content": "Email: rona@example.com"
                          }
                        },
                        {
                          "li": {
                            "content": "Perusahaan: PT. Rajutan Merah"
                          }
                        },
                        {
                          "li": {
                            "content": "Alamat: Jalan kilat menyambar no.23, Kode Pos 17125"
                          }
                        }
                      ]
                    }
                  }
                ]
              }
            },
            {
              "section#form": {
                "content": [
                  {
                    "h2": {
                      "content": "Kirim Pesan"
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
                                "label": "Nomor Telepon",
                                "placeholder": "08xx xxxx xxxx"
                              }
                            ]
                          },
                          {
                            "id": "pesan",
                            "title": "Pesan",
                            "group": [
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
                ]
              }
            }
          ]
        }
      }
    }
  ],
  "data": [
    {
      "id": "profile",
      "sheet": "profile",
      "endpoint": "https://script.google.com/macros/s/AKfycbyROuLghOk80adePxQTF1c0r5_7nLOYvd7FwPXkpfgZZjm2Poz-Al6Y241fXb2bAortTw/exec",
      "params": {
        "apiKey": "CMSrzy78p3hibvuwzv8"
      }
    },
    {
      "id": "content",
      "sheet": "content",
      "endpoint": "https://script.google.com/macros/s/AKfycbyROuLghOk80adePxQTF1c0r5_7nLOYvd7FwPXkpfgZZjm2Poz-Al6Y241fXb2bAortTw/exec",
      "params": {
        "apiKey": "CMSrzy78p3hibvuwzv8"
      }
    },
    {
      "id": "homepage_hero",
      "sheet": "homepage_hero",
      "endpoint": "https://script.google.com/macros/s/AKfycbyROuLghOk80adePxQTF1c0r5_7nLOYvd7FwPXkpfgZZjm2Poz-Al6Y241fXb2bAortTw/exec",
      "params": {
        "apiKey": "CMSrzy78p3hibvuwzv8"
      }
    },
    {
      "id": "homepage_about",
      "sheet": "homepage_about",
      "endpoint": "https://script.google.com/macros/s/AKfycbyROuLghOk80adePxQTF1c0r5_7nLOYvd7FwPXkpfgZZjm2Poz-Al6Y241fXb2bAortTw/exec",
      "params": {
        "apiKey": "CMSrzy78p3hibvuwzv8"
      }
    },
    {
      "id": "homepage_benefits",
      "sheet": "homepage_benefits",
      "endpoint": "https://script.google.com/macros/s/AKfycbyROuLghOk80adePxQTF1c0r5_7nLOYvd7FwPXkpfgZZjm2Poz-Al6Y241fXb2bAortTw/exec",
      "params": {
        "apiKey": "CMSrzy78p3hibvuwzv8"
      }
    },
    {
      "id": "homepage_faq",
      "sheet": "homepage_faq",
      "endpoint": "https://script.google.com/macros/s/AKfycbyROuLghOk80adePxQTF1c0r5_7nLOYvd7FwPXkpfgZZjm2Poz-Al6Y241fXb2bAortTw/exec",
      "params": {
        "apiKey": "CMSrzy78p3hibvuwzv8"
      }
    },
    {
      "id": "homepage_cta",
      "sheet": "homepage_cta",
      "endpoint": "https://script.google.com/macros/s/AKfycbyROuLghOk80adePxQTF1c0r5_7nLOYvd7FwPXkpfgZZjm2Poz-Al6Y241fXb2bAortTw/exec",
      "params": {
        "apiKey": "CMSrzy78p3hibvuwzv8"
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
        "Eyebrow": "Kriya Tangan Sejak Tradisi",
        "Title": "Kehangatan Anyaman Tradisi untuk Ruang Modern Anda",
        "Description": "Rona Rajutan merangkai benang dan serat alami menjadi karya yang membawa rasa hangat, tenang, dan personal ke setiap sudut rumah.",
        "Image": "https://placehold.co/1200x800/4f3274/2d8afc?text=Rona+Rajutan",
        "CTA Label": "Lihat Karya",
        "CTA URL": "/portofolio"
      },
      "about": {
        "Title": "Tentang Rona Rajutan",
        "Description": "Berawal dari kecintaan pada anyaman tradisi, kami mengolah teknik turun-temurun menjadi karya yang relevan bagi gaya hidup modern. Setiap helai dikerjakan dengan tangan, sehingga tidak ada dua karya yang benar-benar sama.",
        "Image": "https://placehold.co/800x600/4f3274/c9b7ff?text=Studio+Rona"
      },
      "benefits": [
        {
          "Title": "Rajutan Custom",
          "Description": "Selimut, syal, dan sarung bantal yang dibuat sesuai ukuran, warna, dan cerita Anda.",
          "Image": "https://placehold.co/400x300/4f3274/2d8afc?text=Rajutan+Custom"
        },
        {
          "Title": "Dekorasi Anyaman",
          "Description": "Keranjang, lampu gantung, dan aksen dinding dari serat alami pilihan.",
          "Image": "https://placehold.co/400x300/4f3274/f6b2ff?text=Dekorasi+Anyaman"
        },
        {
          "Title": "Koleksi Hadiah",
          "Description": "Paket hadiah rajutan untuk momen istimewa, lengkap dengan kartu pesan.",
          "Image": "https://placehold.co/400x300/4f3274/ac68ff?text=Koleksi+Hadiah"
        }
      ],
      "faq": [
        {
          "Title": "Apakah bisa memesan ukuran khusus?",
          "Description": "Bisa. Kami menerima pesanan dengan ukuran, warna, dan bahan yang disesuaikan dengan kebutuhan Anda."
        },
        {
          "Title": "Berapa lama proses pengerjaan?",
          "Description": "Waktu pengerjaan bergantung pada tingkat kerumitan, umumnya dua hingga empat minggu setelah rancangan disetujui."
        },
        {
          "Title": "Apakah melayani pengiriman luar kota?",
          "Description": "Ya, kami mengirim karya ke seluruh Indonesia dengan pengemasan yang aman."
        }
      ],
      "cta": {
        "Title": "Punya Ide Karya Sendiri?",
        "Description": "Ceritakan warna, ukuran, dan suasana yang Anda inginkan. Kami akan membantu mewujudkannya.",
        "CTA Label": "Mulai Percakapan",
        "CTA URL": "/kontak"
      }
    }
  },
  "wizard": {
    "answers": {
      "web-type": "profile",
      "web-name": "rona-rajutan.com",
      "web-reason": "Menghadirkan kehangatan anyaman tradisi ke ruang modern minimalis.",
      "web-author": "",
      "contact-email": "rona@example.com",
      "contact-company": "PT. Rajutan Merah",
      "address-jalan": "Jalan kilat menyambar no.23",
      "address-propinsi": "12",
      "address-kota": "172",
      "address-kecamatan": "2513",
      "address-kelurahan": "27580",
      "address-kodepos": "17125",
      "confirmation": true,
      "detail-product": [
        {
          "title": "Architecto patruus auctor.",
          "slug": "Architecto-patruus-auctor.",
          "summary": "Thalassinus arbustum distinctio amor censura cito quidem virga tersus curo centum coruscus arbustum victus amoveo reiciendis carus stillicidium admitto infit paulatim.;",
          "body": "Sustineo adiuvo arca audacia incidunt. Valens capio vilitas comparo tres subnecto infit audeo. Consequatur quibusdam combibo. Degero cras aequitas demo accusantium constans tamdiu crastinus vergo. Candidus corrupti suffoco desparatus. Solus color praesentium denique voluptatibus.;",
          "thumbnail": "https://placehold.co/300x300/4f3274/2d8afc?text=Architecto patruus auctor.",
          "largeCover": "https://placehold.co/300x300/4f3274/2d8afc?text=Architecto patruus auctor.",
          "date": "Sat Mar 27 2027",
          "category": "Renungan",
          "likes": 2408,
          "author": "Jayeng Pratama",
          "key": "-P0QJc2x98RrXB-DbJy3"
        },
        {
          "title": "Omnis sequi deorsum tutamen clementia.",
          "slug": "Omnis-sequi-deorsum-tutamen-clementia.",
          "summary": "Tepidus vestrum distinctio adhaero urbs pauper tricesimus sol veritatis viduo cumque varius delectatio ea ea acerbitas adnuo audax carmen denuncio adsum tyrannus depopulo.;",
          "body": "Supra cavus approbo texo clarus decor. Tolero solio ipsa viscus contego coaegresco cunabula derideo sapiente temeritas. Corona dens adamo stabilis aptus maxime sufficio debeo. Vos totam audentia. Coerceo aperiam coniecto debilito summisse dedico utrum certus campana statim. Curiositas corporis delego veritatis coniecto alius ambitus.;",
          "thumbnail": "https://placehold.co/300x300/4f3274/f6b2ff?text=Omnis sequi deorsum tutamen clementia.",
          "largeCover": "https://placehold.co/300x300/4f3274/f6b2ff?text=Omnis sequi deorsum tutamen clementia.",
          "date": "Mon Feb 01 2027",
          "category": "Kotbah",
          "likes": 2515,
          "author": "Edison Rahardian",
          "key": "-P0QJc2y32oKdhrsXX0n"
        },
        {
          "title": "Cumque benigne iste.",
          "slug": "Cumque-benigne-iste.",
          "summary": "Truculenter civis conicio stipes cultellus blanditiis quidem alienus vallum communis amissio alioqui strues addo minima adinventitias acerbitas labore adflicto.;",
          "body": "Ter animadverto dedecor. Aduro occaecati ciminatio summisse corona subnecto mollitia. Eos vir aliquam tendo admitto villa aer voluptates. Bellum tolero inventore dicta thermae asperiores delinquo repellat. Truculenter pecus conitor usitas tergo subseco contego stillicidium beatae. Sursum adhaero vetus certe ascit sint votum abbas dicta doloribus.;",
          "thumbnail": "https://placehold.co/300x300/4f3274/c9b7ff?text=Cumque benigne iste.",
          "largeCover": "https://placehold.co/300x300/4f3274/c9b7ff?text=Cumque benigne iste.",
          "date": "Wed Mar 10 2027",
          "category": "Renungan Harian",
          "likes": 1124,
          "author": "Latika Mahestri",
          "key": "-P0QJc2y_GjdNYWmeEQu"
        },
        {
          "title": "Agnitio virga theatrum.",
          "slug": "Agnitio-virga-theatrum.",
          "summary": "Appono suscipio calco aliquam eius tardus odit spectaculum tremo tantum vado audeo cum succedo cui tabula desipio vero cado.;",
          "body": "Aegrotatio constans brevis ventus ars ubi cena accendo eveniet voco. Animus defleo adamo peior vespillo dolorum umbra nulla. Curia cognatus tenus vado damno coerceo caritas. Praesentium vesica fugit ascit decens. Calcar thermae asperiores sum thema aurum. Arguo nam teneo tunc.;",
          "thumbnail": "https://placehold.co/300x300/4f3274/ac68ff?text=Agnitio virga theatrum.",
          "largeCover": "https://placehold.co/300x300/4f3274/ac68ff?text=Agnitio virga theatrum.",
          "date": "Fri Jun 11 2027",
          "category": "Inspirasi",
          "likes": 1251,
          "author": "Winarno Banawa",
          "key": "-P0QJc2yCdQUF01H7XdJ"
        },
        {
          "title": "Cupio textus utrum asper.",
          "slug": "Cupio-textus-utrum-asper.",
          "summary": "Ascisco callide aut considero crastinus paens adfectus cerno adfero cupio magnam carmen calco capitulus verus usitas stultus.;",
          "body": "Tenax vestigium cribro vorax tyrannus super. Vilitas tendo tertius aestus surculus cornu sed. Ipsam cresco tempus terga. Consequatur volaticus ratione veritas tamen. Vulgo caries maxime communis advoco. Testimonium dignissimos ter amaritudo corrumpo clamo abeo omnis tabella votum.;",
          "thumbnail": "https://placehold.co/300x300/4f3274/ff3700?text=Cupio textus utrum asper.",
          "largeCover": "https://placehold.co/300x300/4f3274/ff3700?text=Cupio textus utrum asper.",
          "date": "Sun Aug 15 2027",
          "category": "Kesaksian",
          "likes": 27,
          "author": "Caket Caket Prasasta",
          "key": "-P0QJc2zO5HH9gjo4Flr"
        }
      ]
    },
    "generatedAt": "2026-12-13T05:27:32.926Z"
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
    "route": "layanan",
    "requires": [
      "accordion"
    ]
  },
  {
    "route": "portofolio",
    "requires": [
      "grid"
    ]
  },
  {
    "route": "kontak",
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
