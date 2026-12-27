import { ArrowUpRight, Star, X } from 'lucide-react';
import { useState } from 'react';
import { CUSTOMER_REVIEWS, GALLERY_CREATIONS } from '../data/catalog';
import { GalleryCreation } from '../types';
import { buildCustomInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

function GalleryImage({ item }: { item: GalleryCreation }) {
  const [failed, setFailed] = useState(false);

  if (item.image && !failed) {
    return (
      <img
        src={item.image}
        alt={item.imageAlt || item.title}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div className="w-full h-full bg-[#EFF2F0] p-6 flex flex-col justify-end gap-2">
      <div className="flex gap-2">
        {item.swatchFallback.map((swatch) => (
          <span
            key={swatch.hex}
            className="w-6 h-6 rounded-sm border border-[#1F2421]/10"
            style={{ backgroundColor: swatch.hex }}
          />
        ))}
      </div>
      <p className="font-display text-lg text-[#1F2421]">{item.title}</p>
    </div>
  );
}

export function GalleryReviewsSection() {
  const [selectedCreation, setSelectedCreation] = useState<GalleryCreation | null>(null);

  const generalCustomUrl = buildWhatsAppUrl(
    buildCustomInquiryMessage({
      subject: 'New Bespoke Crochet Commission',
      note: 'I have a specific project, sizing, or color palette idea I would like to discuss.',
    }),
  );

  return (
    <>
      <section id="gallery" className="py-20 sm:py-24 border-t border-[#E2E6E3] bg-[#FFFFFF]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl space-y-3">
              <p className="text-xs font-medium tracking-wide text-[#5B645F]">
                Custom Creations · Studio Archive
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#1F2421] text-balance">
                Made individually to your measurements and palette
              </h2>
            </div>

            <a
              href={generalCustomUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2.5 text-sm font-semibold text-[#1F2421] bg-[#FFFFFF] border border-[#E2E6E3] hover:border-[#355C68] rounded-md transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>Start a custom request</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {GALLERY_CREATIONS.map((item) => {
              const inquiryUrl = buildWhatsAppUrl(
                buildCustomInquiryMessage({
                  subject: item.title,
                  paletteName: item.paletteName,
                }),
              );

              return (
                <article
                  key={item.id}
                  className="group flex flex-col bg-[#F7F8F7] border border-[#E2E6E3] rounded-lg overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedCreation(item)}
                    className="aspect-[4/3] w-full overflow-hidden bg-[#EFF2F0] text-left"
                    aria-label={`Inspect custom creation ${item.title}`}
                  >
                    <GalleryImage item={item} />
                  </button>

                  <div className="p-6 flex flex-col flex-1 gap-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5B645F]">
                      <span>{item.season}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.paletteName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.commissionLeadTime}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedCreation(item)}
                      className="text-left"
                    >
                      <h3 className="font-display text-2xl font-medium text-[#1F2421] group-hover:text-[#355C68] transition-colors">
                        {item.title}
                      </h3>
                    </button>

                    <p className="text-sm text-[#5B645F] leading-relaxed">{item.caption}</p>

                    <div className="mt-auto pt-4 border-t border-[#E2E6E3] flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedCreation(item)}
                        className="text-xs font-semibold text-[#1F2421] hover:text-[#355C68] underline underline-offset-4 transition-colors whitespace-nowrap"
                      >
                        View details
                      </button>
                      <a
                        href={inquiryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#355C68] hover:text-[#284751] transition-colors whitespace-nowrap"
                      >
                        <span>Request this piece</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="reviews" className="py-20 sm:py-24 border-t border-[#E2E6E3] bg-[#F7F8F7]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl space-y-3">
              <p className="text-xs font-medium tracking-wide text-[#5B645F]">
                Happy Customers · Verified Orders
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#1F2421] text-balance">
                Notes from makers and buyers across PK, UK, and US
              </h2>
            </div>

            <div className="flex items-center gap-2.5 text-sm text-[#5B645F] tabular-nums">
              <div className="flex items-center gap-0.5 text-[#355C68]" aria-label="5 out of 5 stars average">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <span className="font-semibold text-[#1F2421]">5.0</span>
              <span aria-hidden="true">·</span>
              <span>480+ orders completed</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CUSTOMER_REVIEWS.map((review) => (
              <figure
                key={review.id}
                className="flex flex-col h-full p-6 sm:p-7 rounded-lg bg-[#FFFFFF] border border-[#E2E6E3]"
              >
                <div
                  className="flex items-center gap-0.5 text-[#355C68] mb-4"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>

                <blockquote className="text-[15px] text-[#1F2421] leading-relaxed mb-6">
                  “{review.quote}”
                </blockquote>

                <figcaption className="mt-auto pt-4 border-t border-[#E2E6E3] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B645F]">
                  <div>
                    <span className="font-semibold text-[#1F2421]">{review.name}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{review.location}</span>
                  </div>
                  <span>{review.productPurchased}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="custom" className="py-16 sm:py-20 border-t border-[#E2E6E3] bg-[#EFF2F0]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-wide text-[#5B645F]">
              Direct Studio Ordering · WhatsApp Checkout
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#1F2421] text-balance">
              Have a custom sweater, wedding gift, or color palette in mind?
            </h2>
            <p className="text-[15px] text-[#5B645F] leading-relaxed">
              Send your inspiration directly to our studio on WhatsApp. We confirm fiber swatches,
              sizing, PKR or USD quote, and dispatch dates before you pay.
            </p>
          </div>

          <a
            href={generalCustomUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm font-semibold text-white bg-[#355C68] hover:bg-[#284751] rounded-md transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <span>Chat on WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {selectedCreation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1F2421]/45 backdrop-blur-[2px] animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label={selectedCreation.title}
          onClick={() => setSelectedCreation(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-[#FFFFFF] border border-[#E2E6E3] rounded-lg overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2 animate-modal-rise"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCreation(null)}
              aria-label="Close gallery preview"
              className="absolute top-3 right-3 z-10 w-10 h-10 inline-flex items-center justify-center rounded-md bg-[#FFFFFF]/90 text-[#1F2421] border border-[#E2E6E3] hover:bg-[#EFF2F0] transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="aspect-[4/3] md:aspect-auto bg-[#EFF2F0] overflow-hidden">
              <GalleryImage item={selectedCreation} />
            </div>

            <div className="p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="text-xs text-[#5B645F] flex flex-wrap gap-2">
                  <span>{selectedCreation.season}</span>
                  <span aria-hidden="true">·</span>
                  <span>Lead time {selectedCreation.commissionLeadTime}</span>
                </div>
                <h3 className="font-display text-2xl font-medium text-[#1F2421]">
                  {selectedCreation.title}
                </h3>
                <p className="text-sm text-[#5B645F] leading-relaxed">
                  {selectedCreation.details}
                </p>

                <div className="pt-2 space-y-2">
                  <p className="text-xs font-semibold text-[#1F2421]">
                    Palette: {selectedCreation.paletteName}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {selectedCreation.swatchFallback.map((swatch) => (
                      <div key={swatch.hex} className="flex items-center gap-2 text-xs text-[#5B645F]">
                        <span
                          className="w-4 h-4 rounded-sm border border-[#1F2421]/15"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span>{swatch.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(
                  buildCustomInquiryMessage({
                    subject: selectedCreation.title,
                    paletteName: selectedCreation.paletteName,
                    note: 'I would like to commission something inspired by this gallery creation.',
                  }),
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#355C68] hover:bg-[#284751] rounded-md transition-colors"
              >
                <span>Order Similar on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
