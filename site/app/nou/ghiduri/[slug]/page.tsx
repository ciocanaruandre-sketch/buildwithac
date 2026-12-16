import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import "@/components/nou/nou.css";
import "@/components/nou/ghid/ghid.css";
import { Antet } from "@/components/nou/Antet";
import { Formular } from "@/components/nou/Formular";
import { Logo } from "@/components/nou/Logo";
import { BaraPret } from "@/components/nou/servicii/BaraPret";
import { PAGINI_SERVICII } from "@/components/nou/servicii/pagini";
import { PaginaGhid } from "@/components/nou/ghid/PaginaGhid";
import { CardServiciu, componenteMdx } from "@/components/nou/ghid/mdx";
import { ghidFirmeDupaSlug, ghiduriFirme, ghiduriInrudite, parametriGhiduri } from "@/lib/ghiduri";
import { jsonLdGhid, minuteText } from "@/lib/seo-ghid";
import { formatData } from "@/lib/data";
import { SITE } from "@/lib/config";

// Pagina unui ghid pentru firme, în lucru (designul din 2026-12-17). Ascunsă: fără indexare, până la mutarea finală pe /ghiduri/<slug>.
// ca la paginile de serviciu: un slug nelistat așteaptă pagina completă, ca notFound() să dea 404, nu 200
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return parametriGhiduri(ghiduriFirme());
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = ghidFirmeDupaSlug((await params).slug);
  if (!g) return {};
  return {
    title: `${g.titluSeo ?? g.titlu} · buildwithac (ciornă)`,
    description: g.descriere,
    robots: { index: false, follow: false },
    openGraph: { title: g.titlu, description: g.descriere, type: "article" },
  };
}

function Sageata() {
  return (
    <svg className="n-sag" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default async function PaginaGhidFirme({ params }: { params: Promise<{ slug: string }> }) {
  const g = ghidFirmeDupaSlug((await params).slug);
  if (!g) notFound();
  const serviciu = PAGINI_SERVICII.find((p) => p.slug === g.serviciu)!;
  const inrudite = ghiduriInrudite(g, ghiduriFirme());
  const ld = jsonLdGhid(g, `${SITE.url}/ghiduri/${g.slug}`);

  const cap = (
    <>
      {/* <a>, nu <Link>: ca în Antet, cu <Link> Next 16 păstrează pagina veche ascunsă */}
      <nav className="gp-firimituri" aria-label="Firimituri">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/nou">Acasă</a><span aria-hidden="true">›</span><a href="/nou/ghiduri">Ghiduri</a><span aria-hidden="true">›</span><span aria-current="page">{g.titlu}</span>
      </nav>
      <p className="gp-categorie">{g.categorie}</p>
      <h1>{g.titlu}</h1>
      <p className="gp-autor">De echipa buildwithac · actualizat la {formatData(g.actualizat)} · {minuteText(g.minute)} de citit</p>
    </>
  );

  const dupa = (
    <>
      <div className="gp-serviciu-final"><CardServiciu serviciu={g.serviciu} /></div>
      <section className="gp-intrebari" aria-labelledby="intrebari-frecvente">
        <h2 id="intrebari-frecvente">Întrebări frecvente</h2>
        {g.intrebari.map((i) => (
          <details key={i.q}>
            <summary>{i.q}</summary>
            <p>{i.a}</p>
          </details>
        ))}
      </section>
      {g.surse.length > 0 && (
        <section className="gp-surse" aria-labelledby="surse">
          <h2 id="surse">Surse</h2>
          <ol>{g.surse.map((s) => <li key={s.link}><a href={s.link} target="_blank" rel="noopener">{s.nume} ↗</a></li>)}</ol>
        </section>
      )}
      {inrudite.length > 0 && (
        <section className="gp-inrudite" aria-labelledby="mai-departe">
          <h2 id="mai-departe">Citește mai departe</h2>
          <ul>
            {inrudite.map((x) => (
              <li key={x.slug}>
                <a href={`/nou/ghiduri/${x.slug}`}>
                  <span className="gp-inrudit-cat">{x.categorie}</span>
                  <b>{x.titlu}</b>
                  <span>{x.descriere}</span>
                  <Sageata />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );

  return (
    <div className="n-pagina">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <Antet />
      <main>
        <PaginaGhid
          cuprins={g.cuprins}
          cap={cap}
          raspuns={g.raspuns}
          corp={<MDXRemote source={g.corp} components={componenteMdx(g)} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />}
          serviciuMic={<CardServiciu serviciu={g.serviciu} mic />}
          bara={<BaraPret nume={serviciu.nume} pret={serviciu.pret} />}
          dupa={dupa}
        />
        <section className="n-sectiune n-final" id="final">
          <div className="n-w"><Formular serviciu={serviciu.cheie} ghid={g.slug} /></div>
        </section>
      </main>
      <footer className="n-subsol"><div className="n-w"><Logo mare /><span>© 2026 buildwithac</span><span>Ciornă: ghidul</span></div></footer>
    </div>
  );
}
