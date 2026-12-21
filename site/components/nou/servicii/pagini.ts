// Toate paginile de serviciu, în ordinea listei de pe homepage (GRUPE din ../date).
import { ASISTENT_AI } from "./asistent-ai";
import { AUTOMATIZARI_PAGINA } from "./automatizari";
import { CRM_PAGINA } from "./crm";
import { LANDING_PAGE } from "./landing-page";
import { MENTENANTA } from "./mentenanta";
import { SITE_PREZENTARE } from "./site-de-prezentare";
import type { PaginaServiciu } from "./tipuri";

export const PAGINI_SERVICII: PaginaServiciu[] = [SITE_PREZENTARE, LANDING_PAGE, MENTENANTA, AUTOMATIZARI_PAGINA, ASISTENT_AI, CRM_PAGINA];
