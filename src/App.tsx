import { type FormEvent, useEffect, useState } from "react";

const BUSINESS_WHATSAPP = "6281319750367";

const orderServices = [
  "Print digital",
  "Fotokopi",
  "Scan dokumen",
  "Cetak foto",
  "Jasa ketik",
  "Editing dokumen",
 ];

const services = [
  {
    number: "01",
    title: "Print & fotokopi",
    description: "Print untuk tugas, buku, katalog, flyer, dan brosur.",
    selection: "Print digital",
  },
  {
    number: "02",
    title: "Scan & cetak foto",
    description: "Pindai dokumen dan cetak foto berwarna.",
    selection: "Scan dokumen",
  },
  {
    number: "03",
    title: "Jasa ketik & editing dokumen",
    description: "Ketik ulang, rapikan format, atau edit dokumen.",
    selection: "Editing dokumen",
  },

];

const paperOptions = [
  {
    number: "01",
    title: "HVS A4",
    spec: "75 GSM",
    description: "Pilihan praktis untuk tugas dan dokumen sehari-hari.",
    sample: "paper-sample-hvs",
    label: "HVS",
  },
  {
    number: "02",
    title: "Glossy A4",
    spec: "135 GSM",
    description: "Permukaan mengilap untuk foto dan cetakan berwarna.",
    sample: "paper-sample-glossy",
    label: "GLOSSY",
  },
  {
    number: "03",
    title: "Transparan A4",
    spec: "Waterproof, 50 mic",
    description: "Film transparan untuk kebutuhan cetak tahan air.",
    sample: "paper-sample-clear",
    label: "CLEAR",
  },
];

const orderSteps = [
  {
    number: "01",
    title: "Tanya dulu",
    description: "Konfirmasi jenis layanan, bahan, dan waktu pengerjaan.",
  },
  {
    number: "02",
    title: "Kirim file",
    description: "Kirim file dan detail ukuran atau jumlah setelah dibalas.",
  },
  {
    number: "03",
    title: "Ambil pesanan",
    description: "Kami kabari saat hasil cetak atau edit sudah siap.",
  },
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [orderOpen, setOrderOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("Print digital");
  const [quantity, setQuantity] = useState("1");
  const [notes, setNotes] = useState("");

  const openOrder = (service = "Print digital") => {
    setSelectedService(service);
    setQuantity("1");
    setNotes("");
    setMenuOpen(false);
    setOrderOpen(true);
  };

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!orderOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOrderOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [orderOpen]);

  const handleOrderSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const message = [
      "Halo E19 Print Fotocopy, saya ingin bertanya / memesan.",
      "",
      `Layanan: ${selectedService}`,
      `Jumlah: ${quantity || "Belum ditentukan"}`,
      notes.trim() ? `Catatan: ${notes.trim()}` : "",
      "",
      "Mohon info bahan, estimasi waktu, dan cara mengirim file.",
    ]
      .filter(Boolean)
      .join("\n");

    const encodedMessage = encodeURIComponent(message);
    const destination = BUSINESS_WHATSAPP
      ? `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodedMessage}`
      : `https://wa.me/?text=${encodedMessage}`;

    window.open(destination, "_blank", "noopener,noreferrer");
    setOrderOpen(false);
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Lewati ke konten
      </a>

      <header className="site-header">
        <a
          aria-label="E19 Print Fotocopy, beranda"
          className="brand-lockup"
          href="#beranda"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-symbol">E19</span>
          <span className="brand-wordmark">
            PRINT
            <br />
            FOTOCOPY
          </span>
        </a>

        <nav
          aria-label="Navigasi utama"
          className={`site-navigation${menuOpen ? " is-open" : ""}`}
        >
          <a href="#layanan" onClick={() => setMenuOpen(false)}>
            Layanan
          </a>
          <a href="#bahan" onClick={() => setMenuOpen(false)}>
            Bahan cetak
          </a>
          <a href="#cara-pesan" onClick={() => setMenuOpen(false)}>
            Cara pesan
          </a>
          <button
            className="mobile-nav-order"
            onClick={() => openOrder()}
            type="button"
          >
            Tanya via WhatsApp <ArrowIcon diagonal />
          </button>
        </nav>

        <button
          className="header-order"
          onClick={() => openOrder()}
          type="button"
        >
          Tanya via WhatsApp <ArrowIcon diagonal />
        </button>

        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Tutup navigasi" : "Buka navigasi"}
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <span />
          <span />
        </button>
      </header>

      <main id="main-content">
        <section aria-labelledby="hero-title" className="hero-section" id="beranda">
          <div className="hero-content">
            <p className="hero-kicker">
              <span aria-hidden="true" /> Digital printing & document studio
            </p>
            <h1 id="hero-title">
              <span className="hero-brand">E19</span>
              <span className="hero-name">Print Fotocopy</span>
            </h1>
            <p className="hero-description">
              Print, fotokopi, scan, sampai ketik dan editing dokumen. Ceritakan
              kebutuhanmu dulu, kami bantu siapkan hasilnya.
            </p>
            <div className="hero-actions">
              <button
                className="button button-light"
                onClick={() => openOrder()}
                type="button"
              >
                Tanya via WhatsApp <ArrowIcon diagonal />
              </button>
              <a className="text-link text-link-light" href="#layanan">
                Lihat layanan <ArrowIcon />
              </a>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="services-title"
          className="services-section section-shell"
          id="layanan"
        >
          <div className="section-intro" data-reveal>
            <p className="section-kicker">01 / LAYANAN</p>
            <h2 id="services-title">
              Jasa <em>Layanan</em>
            </h2>
            <p className="section-description">
              Kebutuhan cetak dan dokumen harian, dibantu dari file sampai
              selesai.
            </p>
          </div>

          <div
            aria-label="Pilih layanan untuk mulai bertanya"
            className="service-list"
            role="group"
          >
            {services.map((service, index) => (
              <button
                className="service-row"
                data-reveal
                key={service.number}
                onClick={() => openOrder(service.selection)}
                style={{ transitionDelay: `${index * 85}ms` }}
                type="button"
              >
                <span className="service-number">{service.number}</span>
                <span className="service-copy">
                  <span className="service-title">{service.title}</span>
                  <span className="service-description">
                    {service.description}
                  </span>
                </span>
                <span aria-hidden="true" className="service-arrow">
                  <ArrowIcon diagonal />
                </span>
              </button>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="materials-title"
          className="materials-section"
          id="bahan"
        >
          <div className="materials-shell section-shell">
            <div className="materials-intro" data-reveal>
              <p className="section-kicker">02 / BAHAN & PERANGKAT</p>
              <h2 id="materials-title">
                Equipment <em>Paper</em>
              </h2>
              <p className="section-description">
                Ada pilihan kertas untuk dokumen, foto, dan kebutuhan cetak
                transparan.
              </p>
              <div className="machine-spec">
                <span className="machine-spec-label">MESIN CETAK</span>
                <div>
                  <strong>Epson L210</strong>
                  <span>Digital printer untuk cetak warna dan dokumen.</span>
                </div>
              </div>
            </div>

            <div className="paper-list">
              {paperOptions.map((paper, index) => (
                <article
                  className="paper-row"
                  data-reveal
                  key={paper.number}
                  style={{ transitionDelay: `${index * 90}ms` }}
                >
                  <span className="paper-number">{paper.number}</span>
                  <div className="paper-copy">
                    <h3>{paper.title}</h3>
                    <p>
                      <strong>{paper.spec}</strong>
                      <span>{paper.description}</span>
                    </p>
                  </div>
                  <div
                    aria-label={`Contoh tampilan bahan ${paper.title}`}
                    className={`paper-sample ${paper.sample}`}
                  >
                    <span>{paper.label}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="order-title"
          className="order-section"
          id="cara-pesan"
        >
          <div className="order-shell section-shell">
            <div className="order-heading">
              <div data-reveal>
                <p className="section-kicker section-kicker-light">
                  03 / CARA PESAN
                </p>
                <h2 id="order-title">
                  Sebelum datang, <em>WhatsApp dulu.</em>
                </h2>
              </div>
              <div className="order-intro" data-reveal>
                <p>
                  Ceritakan layanan dan jumlah yang dibutuhkan. Kami bantu
                  cek bahan serta waktu pengerjaan sebelum file dikirim.
                </p>
                <button
                  className="button button-light"
                  onClick={() => openOrder()}
                  type="button"
                >
                  Mulai pesan <ArrowIcon diagonal />
                </button>
              </div>
            </div>

            <ol className="steps-list">
              {orderSteps.map((step, index) => (
                <li
                  className="step-item"
                  data-reveal
                  key={step.number}
                  style={{ transitionDelay: `${index * 90}ms` }}
                >
                  <span className="step-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main section-shell">
          <div className="footer-brand">
            <a className="brand-lockup" href="#beranda">
              <span className="brand-symbol">E19</span>
              <span className="brand-wordmark">
                PRINT
                <br />
                FOTOCOPY
              </span>
            </a>
            <p>Print, scan, fotokopi, dan layanan dokumen.</p>
          </div>
          <div className="footer-contact">
            <p className="section-kicker">PESAN TERLEBIH DAHULU</p>
            <p>Mohon WhatsApp sebelum datang atau mengirim file.</p>
            <button
              className="text-link footer-link"
              onClick={() => openOrder()}
              type="button"
            >
              Mulai pesan <ArrowIcon diagonal />
            </button>
          </div>
        </div>
        <div className="footer-bottom section-shell">
          <span>© {new Date().getFullYear()} E19 Print Fotocopy</span>
          <a href="#beranda">Kembali ke atas <span aria-hidden="true">↑</span></a>
        </div>
      </footer>

      {orderOpen && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOrderOpen(false);
          }}
        >
          <section
            aria-labelledby="modal-title"
            aria-modal="true"
            className="order-modal"
            role="dialog"
          >
            <div className="modal-heading">
              <div>
                <p className="section-kicker">MULAI PESANAN</p>
                <h2 id="modal-title">Siapkan pesanmu.</h2>
              </div>
              <button
                aria-label="Tutup formulir pesanan"
                className="modal-close"
                onClick={() => setOrderOpen(false)}
                type="button"
              >
                <span />
                <span />
              </button>
            </div>
            <p className="modal-description">
              Isi detail singkat. Pesan akan dibuka di WhatsApp untuk
              dikonfirmasi sebelum file dikirim.
            </p>

            <form className="order-form" onSubmit={handleOrderSubmit}>
              <label>
                Layanan
                <select
                  onChange={(event) => setSelectedService(event.target.value)}
                  value={selectedService}
                >
                  {orderServices.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Jumlah lembar / item
                <input
                  min="1"
                  onChange={(event) => setQuantity(event.target.value)}
                  type="number"
                  value={quantity}
                />
              </label>
              <label>
                Catatan
                <textarea
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Contoh: A4, full color, dua sisi..."
                  rows={3}
                  value={notes}
                />
              </label>
              <button className="button button-dark form-submit" type="submit">
                Lanjut ke WhatsApp <ArrowIcon diagonal />
              </button>
              <p className="form-note">
                Mohon konfirmasi bahan dan waktu pengerjaan terlebih dahulu.
              </p>
            </form>
          </section>
        </div>
      )}
    </>
  );
}

export default App;