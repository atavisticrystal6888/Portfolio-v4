// Relative, not "@/", so this constants module needs no path alias to load.
import { formatDate, formatDateRange } from "./utils";

const DEFAULT_SITE_URL = "https://dhruvsinghal.codes";

export const SITE_URL = (
	process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL
).replace(/\/$/, "");
export const SITE_NAME = "Dhruv Singhal";
export const SITE_TITLE = "Dhruv Singhal | Product Manager & Builder";
/** Default meta description, WebSite and manifest description (claim gate F4; 120-160 chars). */
export const SITE_DESCRIPTION =
	"Dhruv Singhal, Assistant Product Manager at The Sleep Company: case studies in AI evaluation, scope, D2C retention and ride-sharing, with evidence and limits.";
export const SITE_DOMAIN = SITE_URL.replace(/^https?:\/\//, "");
export const SITE_HOST = new URL(SITE_URL).host;
export const WWW_SITE_HOST = SITE_HOST.startsWith("www.")
	? SITE_HOST
	: `www.${SITE_HOST}`;
export const PERSON_TITLE = "Product Manager & Builder";
/**
 * Current role (owner, Dec 2026): exact title, "Assistant", never
 * "Associate". Used by the hero, /about, /now, the author bio, the contact
 * FAQ and the Person schema (`jobTitle`, `worksFor`), so they never drift.
 */
export const JOB_TITLE = "Assistant Product Manager";
export const EMPLOYER = "The Sleep Company";
/** First month of the current role. */
export const JOB_START = "2026-10";
/** "since October 2026": dates the present role instead of a bare "Currently". */
export const JOB_SINCE = `since ${formatDate(JOB_START, "month")}`;
/**
 * The role in one general line. Company work is confidential: no internal
 * tool, system, metric or project names.
 */
export const JOB_SUMMARY =
	"rolls out the tech and product stack for Sensory Studio, the company's premium bed and bath brand: stores, website and warehouse";
/**
 * The earlier Sleep Company internship, dated: "Jul to Oct 2026". The only
 * place "intern" applies to The Sleep Company.
 */
export const SLEEP_COMPANY_INTERN_TENURE = formatDateRange("2026-07", "2026-10");
/**
 * Person description for schema.org. The present role is dated ("since
 * October 2026"). About one year of experience, never more.
 */
export const PERSON_DESCRIPTION =
	`${JOB_TITLE} at ${EMPLOYER} ${JOB_SINCE}, rolling out the tech and product stack for Sensory Studio, its premium bed and bath brand. About one year of product experience. Writes about AI evaluation, retention and product scope.`;
/** The page that describes the person: the target of every author link. */
export const ABOUT_PATH = "/about";
/**
 * Why to get in touch, in one line. Shown on /contact (page header meta)
 * and beside the hero CTAs on home; one constant so the two never drift.
 * He is employed: no job-seeking line ("looking for", "open to" roles).
 */
export const AVAILABILITY = "Happy to talk about product work and these builds";
export const CONTACT_EMAIL = "dhruvsinghal6888@gmail.com";
export const CONTACT_EMAIL_HREF = `mailto:${CONTACT_EMAIL}`;
/** E.164: what gets copied to the clipboard and published in schema.org. */
export const CONTACT_PHONE = "+917015131885";
/** Grouped for humans; the display form never goes into an href. */
export const CONTACT_PHONE_DISPLAY = "+91 70151 31885";
export const CONTACT_PHONE_HREF = `tel:${CONTACT_PHONE}`;
export const GITHUB_URL = "https://github.com/atavisticrystal6888";
export const LINKEDIN_URL = "https://linkedin.com/in/dhruvsinghal6888";
export const RESUME_HREF = "/resume/dhruv-singhal-resume.pdf";
export const RESUME_FILE_NAME = "dhruv-singhal-resume.pdf";
export const HEADSHOT_PATH = "/images/headshot.svg";

export function absoluteUrl(path = "/") {
	if (!path || path === "/") {
		return SITE_URL;
	}

	if (/^https?:\/\//.test(path)) {
		return path;
	}

	return new URL(path.startsWith("/") ? path : `/${path}`, `${SITE_URL}/`).toString();
}