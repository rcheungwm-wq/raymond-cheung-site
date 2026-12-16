import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { insights, insightIsoDate, relatedInsights as findRelated, stripInlineLinks } from "@/data/insights";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

/** Renders [label](href) markup in body text as links; internal paths use next/link. */
function renderInline(text: string): ReactNode {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const [, label, href] = match;
    const linkStyle = { color: "var(--ink)", textDecoration: "underline", textDecorationColor: "var(--strategic-teal)", textUnderlineOffset: "3px" };
    parts.push(
      href.startsWith("/") ? (
        <Link key={match.index} href={href} style={linkStyle}>{label}</Link>
      ) : (
        <a key={match.index} href={href} target="_blank" rel="noopener noreferrer" style={linkStyle}>{label}</a>
      ),
    );
    last = re.lastIndex;
  }
  if (last === 0) return text;
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return insights.map((insight) => ({ slug: insight.slug }));
}

const SITE_URL = "https://raymondcheungwm.com";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const insight = insights.find((i) => i.slug === slug);
  if (!insight) return { title: "Insight Not Found" };
  const url = `${SITE_URL}/insights/${insight.slug}`;
  // If this post is superseded by a newer one, point the canonical there so
  // Google consolidates ranking signals into the authoritative version.
  const canonicalUrl = insight.canonicalSlug
    ? `${SITE_URL}/insights/${insight.canonicalSlug}`
    : url;
  return {
    title: insight.title,
    description: insight.summary,
    alternates: { canonical: canonicalUrl },
    ...(insight.canonicalSlug && { robots: { index: false, follow: true } }),
    openGraph: {
      title: insight.title,
      description: insight.summary,
      type: "article",
      url,
      publishedTime: insightIsoDate(insight),
      authors: ["Raymond Cheung"],
      section: insight.category,
      images: [{ url: insight.ogImage ?? "/og-default.jpg", width: 1200, height: 630, alt: insight.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: insight.title,
      description: insight.summary,
    },
  };
}

export default async function InsightArticlePage({ params }: Props) {
  const { slug } = await params;
  const insight = insights.find((i) => i.slug === slug);
  if (!insight) notFound();

  const idx = insights.findIndex((i) => i.slug === slug);
  const prev = idx > 0 ? insights[idx - 1] : null;
  const next = idx < insights.length - 1 ? insights[idx + 1] : null;

  const relatedInsights = findRelated(insight, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: insight.title,
    description: insight.summary,
    articleSection: insight.category,
    datePublished: insightIsoDate(insight),
    inLanguage: "en-SG",
    image: `${SITE_URL}${insight.ogImage ?? "/og-default.jpg"}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/insights/${insight.slug}`,
    },
    author: {
      "@type": "Person",
      name: "Raymond Cheung",
      url: SITE_URL,
      jobTitle: "Chartered Actuary and Board Director",
      sameAs: ["https://www.linkedin.com/in/raymond-cheung-erm/"],
    },
    publisher: {
      "@type": "Person",
      name: "Raymond Cheung",
      url: SITE_URL,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Insights", item: `${SITE_URL}/insights` },
      { "@type": "ListItem", position: 3, name: insight.title, item: `${SITE_URL}/insights/${insight.slug}` },
    ],
  };

  const faqSchema = insight.faqs && insight.faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: insight.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: stripInlineLinks(faq.answer),
      },
    })),
  } : null;

  return (
    <div style={{ backgroundColor: "var(--warm-ivory)", paddingTop: "96px" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      {/* Hero */}
      <section style={{
        background: "linear-gradient(135deg, var(--midnight-navy) 0%, var(--executive-navy) 100%)",
        padding: "4rem 2rem 3.5rem",
        position: "relative", overflow: "hidden",
      }}>
        <div aria-hidden="true" style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 60% 70% at 80% 50%, rgba(201,169,97,0.07) 0%, transparent 60%)",
          pointerEvents: "none",
        }} />
        <div style={{ maxWidth: "800px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <Link href="/insights" style={{
            display: "inline-flex", alignItems: "center", gap: "0.5rem",
            fontFamily: "var(--font-ibm-mono), monospace", fontSize: "0.62rem",
            letterSpacing: "0.12em", color: "rgba(26,23,18,0.45)",
            textDecoration: "none", marginBottom: "2rem", textTransform: "uppercase",
          }}>
            <ArrowLeft size={12} /> Back to Insights
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
            <span style={{
              fontFamily: "var(--font-ibm-mono), monospace", fontSize: "0.58rem",
              letterSpacing: "0.1em", color: "var(--ink)",
              backgroundColor: "var(--strategic-teal)",
              padding: "0.3rem 0.75rem", borderRadius: "999px", textTransform: "uppercase",
            }}>{insight.category}</span>
            <span style={{
              display: "flex", alignItems: "center", gap: "0.35rem",
              fontFamily: "var(--font-ibm-mono), monospace", fontSize: "0.62rem",
              letterSpacing: "0.08em", color: "rgba(26,23,18,0.4)",
            }}>
              <Clock size={11} />{insight.readingTime}
            </span>
            <span style={{
              fontFamily: "var(--font-ibm-mono), monospace", fontSize: "0.62rem",
              letterSpacing: "0.06em", color: "rgba(26,23,18,0.3)",
            }}>{insight.date}</span>
          </div>
          <h1 style={{
            fontFamily: "var(--font-plus-jakarta), system-ui, sans-serif",
            fontSize: "clamp(1.6rem, 3vw, 2.4rem)", fontWeight: 800,
            letterSpacing: "-0.025em", color: "var(--ink)", lineHeight: 1.2,
          }}>
            {insight.title}
          </h1>
        </div>
      </section>

      {/* Article body */}
      <section style={{ padding: "4rem 2rem" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          {/* Byline */}
          <div style={{
            display: "flex", alignItems: "center", gap: "1rem",
            paddingBottom: "2.5rem", marginBottom: "2.5rem",
            borderBottom: "1px solid rgba(26,23,18,0.1)",
          }}>
            <div style={{
              width: "44px", height: "44px", borderRadius: "50%",
              background: "linear-gradient(135deg, var(--strategic-teal), var(--deep-teal))",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}>
              <span style={{ color: "var(--ink)", fontWeight: 800, fontSize: "0.85rem" }}>RC</span>
            </div>
            <div>
              <p style={{
                fontFamily: "var(--font-plus-jakarta), system-ui, sans-serif",
                fontWeight: 700, fontSize: "0.88rem", color: "var(--ink)",
              }}>Raymond Cheung</p>
              <p style={{
                fontFamily: "var(--font-ibm-mono), monospace", fontSize: "0.6rem",
                letterSpacing: "0.08em", color: "var(--graphite)", opacity: 0.6,
              }}>
                Chartered Actuary · CRO · Board Adviser · Singapore
              </p>
            </div>
          </div>

          {/* Lead paragraph */}
          <p style={{
            fontSize: "1.12rem", color: "var(--ink)", lineHeight: 1.85,
            fontWeight: 500, marginBottom: "2rem",
          }}>{insight.summary}</p>

          {/* Body sections */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {insight.body.map((section, i) => {
              if (section.type === "heading") {
                return (
                  <h2 key={i} style={{
                    fontFamily: "var(--font-plus-jakarta), system-ui, sans-serif",
                    fontSize: "1.25rem", fontWeight: 700, letterSpacing: "-0.02em",
                    color: "var(--ink)", marginTop: "1rem",
                    paddingTop: "1rem", borderTop: "1px solid rgba(26,23,18,0.06)",
                  }}>{section.text}</h2>
                );
              }
              if (section.type === "pullquote") {
                return (
                  <blockquote key={i} style={{
                    borderLeft: "3px solid var(--strategic-teal)",
                    paddingLeft: "1.5rem", margin: "0.5rem 0",
                  }}>
                    <p style={{
                      fontFamily: "var(--font-cormorant, Georgia), serif",
                      fontSize: "1.2rem", fontStyle: "italic", fontWeight: 600,
                      color: "var(--ink)", lineHeight: 1.55,
                    }}>&ldquo;{section.text}&rdquo;</p>
                  </blockquote>
                );
              }
              if (section.type === "list" && section.items) {
                return (
                  <ul key={i} style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                    {section.items.map((item, j) => (
                      <li key={j} style={{ display: "flex", alignItems: "flex-start", gap: "0.85rem" }}>
                        <span aria-hidden="true" style={{
                          color: "var(--strategic-teal)", fontSize: "0.6rem",
                          marginTop: "0.45rem", flexShrink: 0,
                        }}>◆</span>
                        <span style={{ fontSize: "0.95rem", color: "var(--graphite)", lineHeight: 1.75, opacity: 0.88 }}>{renderInline(item)}</span>
                      </li>
                    ))}
                  </ul>
                );
              }
              if (section.type === "image" && section.src) {
                return (
                  <figure key={i} style={{ margin: "0.5rem 0" }}>
                    <div style={{ position: "relative", width: "100%", borderRadius: "var(--r-card)", overflow: "hidden", aspectRatio: "16/10" }}>
                      <Image src={section.src} alt={section.alt || ""} fill style={{ objectFit: "cover" }} sizes="(max-width: 899px) 100vw, 720px" />
                    </div>
                    {section.caption && (
                      <figcaption style={{ fontSize: "0.75rem", color: "var(--graphite)", opacity: 0.55, marginTop: "0.5rem", fontStyle: "italic" }}>{section.caption}</figcaption>
                    )}
                  </figure>
                );
              }
              if (section.type === "image-grid" && section.images) {
                return (
                  <div key={i} style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "0.75rem", margin: "0.5rem 0" }}>
                    {section.images.map((img, j) => (
                      <div key={j} style={{ position: "relative", borderRadius: "var(--r-card)", overflow: "hidden", aspectRatio: "4/3" }}>
                        <Image src={img.src} alt={img.alt} fill style={{ objectFit: "cover" }} sizes="(max-width: 899px) 50vw, 360px" />
                      </div>
                    ))}
                  </div>
                );
              }
              return (
                <p key={i} style={{
                  fontSize: "0.975rem", color: "var(--graphite)", lineHeight: 1.85, opacity: 0.88,
                }}>{section.text ? renderInline(section.text) : null}</p>
              );
            })}
          </div>

          {/* FAQ section */}
          {insight.faqs && insight.faqs.length > 0 && (
            <div style={{ marginTop: "3rem", paddingTop: "2.5rem", borderTop: "1px solid rgba(26,23,18,0.08)" }}>
              <p style={{
                fontFamily: "var(--font-ibm-mono), monospace", fontSize: "0.6rem",
                letterSpacing: "0.16em", color: "var(--gold)", textTransform: "uppercase",
                marginBottom: "1.5rem",
              }}>Common Questions</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                {insight.faqs.map((faq, i) => (
                  <div key={i} style={{ borderLeft: "2px solid var(--rule-soft)", paddingLeft: "1.25rem" }}>
                    <p style={{
                      fontFamily: "var(--font-plus-jakarta), system-ui, sans-serif",
                      fontWeight: 700, fontSize: "0.92rem", color: "var(--ink)",
                      marginBottom: "0.6rem", lineHeight: 1.4,
                    }}>{faq.question}</p>
                    <p style={{
                      fontSize: "0.88rem", color: "var(--graphite)", lineHeight: 1.8, opacity: 0.88,
                    }}>{renderInline(faq.answer)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related insights */}
          {relatedInsights.length > 0 && (
            <div style={{ marginTop: "3rem", paddingTop: "2.5rem", borderTop: "1px solid rgba(26,23,18,0.08)" }}>
              <p style={{
                fontFamily: "var(--font-ibm-mono), monospace", fontSize: "0.6rem",
                letterSpacing: "0.16em", color: "var(--strategic-teal)", textTransform: "uppercase",
                marginBottom: "1.25rem",
              }}>Related insights</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {relatedInsights.map((r) => (
                  <Link key={r.slug} href={`/insights/${r.slug}`} style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    padding: "1rem 1.25rem",
                    border: "1px solid rgba(26,23,18,0.1)", borderRadius: "2px",
                    textDecoration: "none", gap: "1rem",
                  }}>
                    <span style={{
                      fontFamily: "var(--font-plus-jakarta), system-ui, sans-serif",
                      fontWeight: 600, fontSize: "0.85rem", color: "var(--ink)", lineHeight: 1.4,
                    }}>{r.title}</span>
                    <ArrowRight size={14} color="var(--strategic-teal)" style={{ flexShrink: 0 }} />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Author card */}
          <div style={{
            marginTop: "4rem", padding: "2rem 2.5rem",
            background: "linear-gradient(135deg, var(--midnight-navy), var(--executive-navy))",
            borderRadius: "2px",
          }}>
            <p style={{
              fontFamily: "var(--font-ibm-mono), monospace", fontSize: "0.6rem",
              letterSpacing: "0.14em", color: "var(--gold)", textTransform: "uppercase",
              marginBottom: "1rem",
            }}>About the author</p>
            <p style={{ fontSize: "0.88rem", color: "rgba(26,23,18,0.8)", lineHeight: 1.75, marginBottom: "1.25rem" }}>
              Raymond Cheung is a Chartered Actuary, C-suite executive and board adviser with more than 20 years of experience across Asia in risk management, insurance, ESG and corporate governance. He is the CEO of CER Consultancy and an accredited trainer at SMU Academy and the Singapore College of Insurance.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <Link href="/contact" style={{
                display: "inline-flex", alignItems: "center", gap: "0.4rem",
                padding: "0.6rem 1.25rem", borderRadius: "999px",
                background: "var(--strategic-teal)", color: "var(--ink)",
                fontFamily: "var(--font-plus-jakarta), system-ui, sans-serif",
                fontWeight: 600, fontSize: "0.78rem", textDecoration: "none",
              }}>
                Work with Raymond <ArrowRight size={12} />
              </Link>
              <a href="https://www.linkedin.com/in/raymond-cheung-actuary/" target="_blank" rel="noopener noreferrer" style={{
                display: "inline-flex", alignItems: "center", gap: "0.4rem",
                padding: "0.6rem 1.25rem", borderRadius: "999px",
                border: "1px solid rgba(26,23,18,0.2)", color: "rgba(26,23,18,0.7)",
                fontFamily: "var(--font-plus-jakarta), system-ui, sans-serif",
                fontSize: "0.78rem", textDecoration: "none",
              }}>
                Follow on LinkedIn
              </a>
            </div>
          </div>

          {/* Prev / Next navigation */}
          <nav aria-label="Article navigation" style={{
            marginTop: "3rem", paddingTop: "2rem",
            borderTop: "1px solid rgba(26,23,18,0.08)",
            display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem",
          }}>
            {prev ? (
              <Link href={`/insights/${prev.slug}`} style={{
                textDecoration: "none", padding: "1.25rem",
                border: "1px solid rgba(26,23,18,0.1)", borderRadius: "2px",
                display: "block", transition: "border-color 0.2s",
              }}>
                <p style={{ fontFamily: "var(--font-ibm-mono), monospace", fontSize: "0.58rem", letterSpacing: "0.1em", color: "var(--graphite)", opacity: 0.5, marginBottom: "0.4rem" }}>← Previous</p>
                <p style={{ fontFamily: "var(--font-plus-jakarta), system-ui, sans-serif", fontWeight: 600, fontSize: "0.82rem", color: "var(--ink)", lineHeight: 1.4 }}>{prev.title}</p>
              </Link>
            ) : <div />}
            {next ? (
              <Link href={`/insights/${next.slug}`} style={{
                textDecoration: "none", padding: "1.25rem",
                border: "1px solid rgba(26,23,18,0.1)", borderRadius: "2px",
                display: "block", textAlign: "right", transition: "border-color 0.2s",
              }}>
                <p style={{ fontFamily: "var(--font-ibm-mono), monospace", fontSize: "0.58rem", letterSpacing: "0.1em", color: "var(--graphite)", opacity: 0.5, marginBottom: "0.4rem" }}>Next →</p>
                <p style={{ fontFamily: "var(--font-plus-jakarta), system-ui, sans-serif", fontWeight: 600, fontSize: "0.82rem", color: "var(--ink)", lineHeight: 1.4 }}>{next.title}</p>
              </Link>
            ) : <div />}
          </nav>

          <div style={{ marginTop: "2rem" }}>
            <Link href="/insights" style={{
              display: "inline-flex", alignItems: "center", gap: "0.5rem",
              fontSize: "0.85rem", fontWeight: 600, color: "var(--strategic-teal)",
              textDecoration: "none",
              fontFamily: "var(--font-plus-jakarta), system-ui, sans-serif",
            }}>
              <ArrowLeft size={14} /> All insights
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
