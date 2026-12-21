import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import "@/components/nou/nou.css";
import "@/components/nou/ghid/ghid.css";
import { Antet } from "@/components/nou/Antet";
import { Formular } from "@/components/nou/Formular";
import { Subsol } from "@/components/nou/Subsol";
import { BaraPret } from "@/components/nou/servicii/BaraPret";
import { PAGINI_SERVICII } from "@/components/nou/servicii/pagini";
import { PaginaGhid } from "@/components/nou/ghid/PaginaGhid";
import { CardServiciu, componenteMdx } from "@/components/nou/ghid/mdx";
import { ghiduriFirme, ghiduriInrudite, type GhidFirme } from "@/lib/ghiduri";
import { MARIME_OG } from "@/lib/imagine";
import { jsonLdGhid, minuteText } from "@/lib/seo-ghid";
import { formatData } from "@/lib/data";
import { SITE } from "@/lib/config";

/** Metadatele unui ghid pentru firme; imaginea de la distribuire o desenează app/ghiduri/[slug]/imagine. */
export function metadateGhidFirme(g: GhidFirme): Metadata {
  const cale = `/ghiduri/${g.slug}`;
  return {
    title: `${g.titluSeo ?? g.titlu} · buildwithac`,
    description: g.descriere,
    alternates: { canonical: cale },
    openGraph: { title: g.titlu, description: g.descriere, type: "article", url: cale, images: [{ url: `${cale}/imagine`, ...MARIME_OG, alt: g.titlu }] },
  };
}

function Sageata() {
  return (
    <svg className="n-sag" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Pagina unui ghid pentru firme: varianta B „Cuprinsul lateral” (aleasă de Andrei pe 2026-12-17). */
export function PaginaGhidFirme({ g }: { g: GhidFirme }) {
  const serviciu = PAGINI_SERVICII.find((p) => p.slug === g.serviciu)!;
  const inrudite = ghiduriInrudite(g, ghiduriFirme());
  const ld = jsonLdGhid(g, `${SITE.url}/ghiduri/${g.slug}`);

  const cap = (
    <>
      {/* <a>, nu <Link>: ca în Antet, cu <Link> Next 16 păstrează pagina veche ascunsă */}
      <nav className="gp-firimituri" aria-label="Firimituri">
        <a href="/">Acasă</a><span aria-hidden="true">›</span><a href="/ghiduri">Ghiduri</a><span aria-hidden="true">›</span><span aria-current="page">{g.titlu}</span>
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
                <a href={`/ghiduri/${x.slug}`}>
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
      <Subsol />
    </div>
  );
}
