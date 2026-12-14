"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  FileText,
  X,
} from "lucide-react";


const CERTIFICATES = [
  {
    title: "Certificate title 1",
    issuer: "Issuing organisation",
    file: "/certificates/certificate-1.pdf",
    preview: "/certificates/certificate-1.jpg",
  },
  {
    title: "Certificate title 2",
    issuer: "Issuing organisation",
    file: "/certificates/certificate-2.pdf",
    preview: "/certificates/certificate-2.jpg",
  },
  {
    title: "Certificate title 3",
    issuer: "Issuing organisation",
    file: "/certificates/certificate-3.pdf",
    preview: "/certificates/certificate-3.jpg",
  },
];

const isPdf = (path) => path.toLowerCase().endsWith(".pdf");

/* Shows the preview image, or a file icon if there is none or it fails to load */
function Thumbnail({ cert, className }) {
  const [failed, setFailed] = useState(false);
  const src = cert.preview || (isPdf(cert.file) ? null : cert.file);

  if (!src || failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#eef4fd] text-[#1b3f8b]">
        <FileText className="h-14 w-14" strokeWidth={1.25} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={cert.title}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

function CertificateModal({ index, onChange, onClose }) {
  const ref = useRef(null);
  const open = index !== null;
  const cert = open ? CERTIFICATES[index] : null;
  const total = CERTIFICATES.length;

  const step = (dir) => onChange((index + dir + total) % total);

  // The native <dialog> handles focus trapping and the Escape key for us
  useEffect(() => {
    const dialog = ref.current;
    if (!open) {
      if (dialog.open) dialog.close();
      return;
    }
    if (!dialog.open) dialog.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden"; // stop the page scrolling behind
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const arrow =
    "absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#0a2e6e] shadow-md transition hover:bg-[#d6b65f]";

  return (
    <dialog
      ref={ref}
      aria-label={cert?.title || "Certificate preview"}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()} // click outside
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
      className="m-auto w-[min(94vw,880px)] max-w-none overflow-hidden rounded-[20px] bg-white p-0 shadow-2xl backdrop:bg-[#061a40]/80 backdrop:backdrop-blur-sm"
    >
      {cert && (
        <div className="flex max-h-[90dvh] flex-col">
          {/* header */}
          <div className="flex items-center justify-between gap-4 border-b border-[#dbe6f5] px-5 py-3">
            <div className="min-w-0">
              <h3 className="truncate font-serif text-[19px] font-semibold text-[#0f2a5c]">
                {cert.title}
              </h3>
              <p className="truncate text-[13px] text-[#52667d]">{cert.issuer}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#0a2e6e] transition hover:bg-[#eef4fd]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* preview */}
          <div className="relative h-[65dvh] min-h-0 bg-[#f6faff]">
            {isPdf(cert.file) && !cert.preview ? (
              <iframe
                key={cert.file}
                src={cert.file}
                title={cert.title}
                className="h-full w-full border-0"
              />
            ) : (
              <motion.div
                key={cert.file}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="h-full w-full p-4"
              >
                <Thumbnail cert={cert} className="h-full w-full object-contain" />
              </motion.div>
            )}

            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous certificate"
                  className={`${arrow} left-3`}
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next certificate"
                  className={`${arrow} right-3`}
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {/* actions */}
          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#dbe6f5] px-5 py-3">
            <a
              href={cert.file}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#b3c8e6] px-5 py-2.5 text-[14px] font-semibold text-[#0a2e6e] transition hover:bg-[#eef4fd]"
            >
              Open in new tab <ExternalLink className="h-4 w-4" />
            </a>
            <a
              href={cert.file}
              download
              className="inline-flex items-center gap-2 rounded-full bg-[#0a2e6e] px-5 py-2.5 text-[14px] font-semibold text-white transition hover:bg-[#123f91]"
            >
              Download <Download className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function Certificates() {
  const [active, setActive] = useState(null); // index of the open certificate

  return (
    <section id="certificates" className="bg-[#f6faff]">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-[5%] sm:py-16 lg:px-[5.5%]">
        <div className="mx-auto max-w-[700px] text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#b3c8e6] bg-[#e1ebfa] px-4 py-2 text-[13px] font-medium text-[#1b3f8b]">
            <Award className="h-4 w-4 text-[#c8921f]" />
            Certifications
          </span>
          <h2 className="mt-4 text-[26px] font-semibold tracking-tight text-[#0f2a5c] sm:text-[40px]">
            Our Certificates
          </h2>
          <p className="mt-3 text-[15px] leading-[1.65] text-[#52667d]">
            View or download our certificates.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {CERTIFICATES.map((cert, i) => (
            <motion.article
              key={cert.file}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="flex flex-col overflow-hidden rounded-[22px] border border-[#dbe6f5] bg-white shadow-[0_16px_32px_-22px_rgba(30,80,180,0.5)] transition-colors hover:border-[#d6b65f]"
            >
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`View ${cert.title}`}
                className="group relative aspect-[4/3] overflow-hidden bg-[#eef4fd]"
              >
                <Thumbnail
                  cert={cert}
                  className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-[#0a2e6e]/60 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[14px] font-semibold text-[#0a2e6e]">
                    <Eye className="h-4 w-4" /> View
                  </span>
                </span>
              </button>

              <div className="flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <h3 className="truncate font-serif text-[18px] font-semibold text-[#0f2a5c]">
                    {cert.title}
                  </h3>
                  <p className="truncate text-[13px] text-[#52667d]">{cert.issuer}</p>
                </div>
                <a
                  href={cert.file}
                  download
                  aria-label={`Download ${cert.title}`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0a2e6e] text-white transition hover:bg-[#d6b65f] hover:text-[#0a2e6e]"
                >
                  <Download className="h-4 w-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <CertificateModal index={active} onChange={setActive} onClose={() => setActive(null)} />
    </section>
  );
}