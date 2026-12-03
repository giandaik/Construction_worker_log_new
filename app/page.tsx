"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  Building2,
  Camera,
  ClipboardCheck,
  CloudSun,
  Database,
  FileDown,
  HardHat,
  Languages,
  Lock,
  Mail,
  MapPin,
  Monitor,
  ShieldCheck,
  Smartphone,
  Tablet,
  Timer,
  UserPlus,
  Users,
  WifiOff,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { apiFetch } from "@/lib/apiClient"

type Lang = "en" | "el"

const copy = {
  en: {
    brand: "Sitely — Construction Log",
    nav: { features: "Features", devices: "Devices", how: "How it works", trust: "Trust" },
    signIn: "Sign in",
    getStarted: "Request access",
    openDashboard: "Open dashboard",
    heroBadge: "For site supervisors and engineers",
    heroTitle: "The end-of-shift log, signed before you leave the site.",
    heroSub:
      "The shift goes into the phone at the site: the work done, the crew, the materials, the weather, the photos. The supervisor signs before anyone leaves.",
    heroCta: "Request access",
    heroSecondary: "See how it works",
    sampleCta: "Open a signed log without signing up",
    sampleLog: "View a sample log",
    trust: ["Works with no signal and syncs itself", "Two signatures, then the log locks", "One PDF for each day"],
    productBadge: "The end-of-shift log, about two minutes",
    productTitle: "The whole shift on one screen.",
    productSub:
      "Each log holds the site and date, weather and temperature, the work done, crew by trade, equipment by hours, materials with a quantity and unit, drawing references, photos and both signatures.",
    featuresTitle: "What a log records",
    featuresSub: "One record, filled at the site, so nobody types it again in the office.",
    devicesBadge: "One record on every device",
    devicesTitle: "Start on the phone, sign on the tablet.",
    devicesSub:
      "One account, the same logs. Start a shift on the phone, review and sign on the tablet, export from the laptop. All three read the same records.",
    devices: [
      {
        name: "iPhone",
        title: "The two-minute log",
        desc: "Large buttons, high contrast, works with no signal. The shift goes in before the walk back to the van.",
      },
      {
        name: "iPad",
        title: "The week on one screen",
        desc: "Open logs side by side, see what is waiting on a signature, and sign it on the screen.",
      },
      {
        name: "Desktop",
        title: "The office view",
        desc: "Projects, people, exports and the full history, for the desk that keeps the file.",
      },
    ],
    platformLine: "Native apps for iPhone, iPad and Android · runs in any modern browser",
    f8t: "Every person belongs to one organisation",
    f8d:
      "Each person joins one organisation with the role you assign. The invitation arrives by email with the role already on it.",
    f9t: "Organisations and roles",
    f9d:
      "Each organisation keeps its own sites, logs and people. A worker, a supervisor and an admin each see what their role allows.",
    f1t: "Capture with no signal",
    f1d:
      "Write the log in the trench, with no signal. Logs and photos wait on the device and sync when the connection returns.",
    f2t: "Photo proof",
    f2d:
      "Photos are resized on the phone before upload and stored with the log, so the record holds the picture itself.",
    f3t: "Signed approvals",
    f3d:
      "Workers submit and supervisors sign. The log shows whether it is pending, signed or complete.",
    f4t: "Site context",
    f4d:
      "Weather and temperature go on every log, with the site's address and coordinates taken from the project record.",
    f5t: "Structured crews and materials",
    f5d:
      "Personnel by role, equipment by the hour, materials with a quantity and a unit. Each field takes a number or a pick from a list rather than a paragraph of text.",
    f6t: "PDF reports",
    f6d: "Daily logs export to PDF for the file, the owner or the client.",
    f7t: "Email notifications",
    f7d:
      "The office gets an email when a log is signed, rejected or completed, and the final report arrives with the PDF attached.",
    howTitle: "From site to signed in three steps",
    s1t: "Log it at the site",
    s1d:
      "Two minutes at the end of the shift: what was done, who was there, the photos, the weather.",
    s1img: "/screenshots/v2/phone.png",
    s2t: "It syncs itself",
    s2d:
      "Logs wait on the device while you have no connection and sync when it returns.",
    s2img: "/screenshots/v2/tablet.png",
    s3t: "Signed and filed",
    s3d:
      "The supervisor reviews and signs, and the report stays on file.",
    s3img: "/screenshots/14-signatures.png",
    rolesTitle: "What each role sees",
    r1t: "Worker",
    r1d:
      "Large buttons and high contrast, with capture that works offline. The shift goes in without waiting for a signal.",
    r2t: "Site supervisor",
    r2d:
      "One dashboard with the logs waiting on a signature and the ones already signed.",
    r3t: "Admin and office",
    r3d:
      "Projects, users, drawings and the full history, in one place.",
    offlineTitle: "The log is finished before the van leaves.",
    offlineBody:
      "Basements, trenches and unfinished floors have no signal. The log and its photos stay on the phone and sync at the next signal, so the office gets what was written at the site.",
    offlineList: [
      "Pending logs survive a shutdown",
      "Photos queue with the log",
      "Sync resumes when the signal returns",
    ],
    trustBadge: "What keeps the record intact",
    trustTitle: "The record is still there years later.",
    trustSub:
      "A signed site log is a legal record, and the app treats it like one.",
    trust1t: "Signed, then locked",
    trust1d:
      "A completed log with both signatures locks. Nothing in it can be edited or removed afterwards, and the signatures stay attached to the record.",
    trust2t: "Your data stays yours",
    trust2d:
      "Any record can be exported or deleted on request. Site data is never sold and never passed to third parties.",
    trust3t: "Protected in transit and at rest",
    trust3d:
      "Passwords are hashed with bcrypt, and access is role-based: workers, supervisors and the office each see only their own sites and logs.",
    trust4t: "Offline by default",
    trust4d:
      "Logs and photos wait on the device and sync when the signal returns, so the record survives a day with no network.",
    statsTitle: "Numbers from the app",
    stats1v: "~2 min",
    stats1l: "per end-of-shift log",
    stats2v: "3",
    stats2l: "roles, each with its own view",
    stats3v: "Offline",
    stats3l: "logs wait on the device, then sync themselves",
    ctaTitle: "Log the first shift the same day.",
    ctaSub:
      "Sitely is set up per organisation. Send a request and the invitation arrives by email.",
    footerTagline: "Daily site records, signed and kept on file.",
    footerRights: "Sitely — Construction Log.",
  },
  el: {
    brand: "Sitely — Ημερολόγιο Εργοταξίου",
    nav: { features: "Δυνατότητες", devices: "Συσκευές", how: "Πώς λειτουργεί", trust: "Αξιοπιστία" },
    signIn: "Είσοδος",
    getStarted: "Ζητήστε πρόσβαση",
    openDashboard: "Άνοιγμα πίνακα",
    heroBadge: "Για επιβλέποντες και μηχανικούς εργοταξίου",
    heroTitle: "Το δελτίο βάρδιας, υπογραμμένο πριν φύγεις από το εργοτάξιο.",
    heroSub:
      "Η βάρδια μπαίνει στο τηλέφωνο, στο εργοτάξιο: εργασίες, συνεργείο, υλικά, καιρός, φωτογραφίες. Ο επιβλέπων υπογράφει πριν φύγει κανείς.",
    heroCta: "Ζητήστε πρόσβαση",
    heroSecondary: "Πώς λειτουργεί",
    sampleCta: "Δες ένα υπογεγραμμένο δελτίο χωρίς εγγραφή",
    sampleLog: "Δείτε ένα δείγμα δελτίου",
    trust: ["Δουλεύει χωρίς σήμα και συγχρονίζεται", "Δύο υπογραφές και το δελτίο κλειδώνει", "Ένα PDF για κάθε ημέρα"],
    productBadge: "Το δελτίο τέλους βάρδιας, σε δύο λεπτά περίπου",
    productTitle: "Όλη η βάρδια σε μία οθόνη.",
    productSub:
      "Κάθε δελτίο κρατά έργο και ημερομηνία, καιρό και θερμοκρασία, τις εργασίες, συνεργείο ανά ειδικότητα, εξοπλισμό ανά ώρα, υλικά με ποσότητα και μονάδα, αναφορές σχεδίων, φωτογραφίες και τις δύο υπογραφές.",
    featuresTitle: "Τι καταγράφει το δελτίο",
    featuresSub: "Ένα αρχείο, συμπληρωμένο στο εργοτάξιο, ώστε να μη το ξαναγράφει κανείς στο γραφείο.",
    devicesBadge: "Ένα αρχείο σε κάθε συσκευή",
    devicesTitle: "Ξεκινάς στο τηλέφωνο, υπογράφεις στο tablet.",
    devicesSub:
      "Ένας λογαριασμός, τα ίδια δελτία. Ξεκινάς τη βάρδια στο τηλέφωνο, ελέγχεις και υπογράφεις στο tablet, εξάγεις από το laptop. Και οι τρεις βλέπουν τα ίδια αρχεία.",
    devices: [
      {
        name: "iPhone",
        title: "Το δελτίο των δύο λεπτών",
        desc: "Μεγάλα κουμπιά, υψηλή αντίθεση, δουλεύει χωρίς σήμα. Η βάρδια μπαίνει πριν φτάσεις στο βαν.",
      },
      {
        name: "iPad",
        title: "Η εβδομάδα σε μία οθόνη",
        desc: "Ανοιχτά δελτία δίπλα-δίπλα, ποιο περιμένει υπογραφή, και υπογραφή στην οθόνη.",
      },
      {
        name: "Υπολογιστής",
        title: "Η όψη του γραφείου",
        desc: "Έργα, άνθρωποι, εξαγωγές και όλο το ιστορικό, για το γραφείο που κρατά τον φάκελο.",
      },
    ],
    platformLine: "Native εφαρμογές για iPhone, iPad και Android · τρέχει σε κάθε σύγχρονο browser",
    f8t: "Κάθε πρόσωπο ανήκει σε μία οργάνωση",
    f8d:
      "Κάθε πρόσωπο μπαίνει σε μία οργάνωση με τον ρόλο που ορίζεις. Η πρόσκληση φτάνει με email και ο ρόλος είναι ήδη πάνω της.",
    f9t: "Οργανώσεις και ρόλοι",
    f9d:
      "Κάθε οργάνωση κρατά δικά της έργα, δελτία και ανθρώπους. Ο εργαζόμενος, ο επιβλέπων και ο διαχειριστής βλέπουν ό,τι επιτρέπει ο ρόλος τους.",
    f1t: "Καταγραφή χωρίς σήμα",
    f1d:
      "Γράφεις το δελτίο στο εργοτάξιο, χωρίς σήμα. Δελτία και φωτογραφίες περιμένουν στη συσκευή και συγχρονίζονται όταν επιστρέψει η σύνδεση.",
    f2t: "Φωτογραφική τεκμηρίωση",
    f2d:
      "Οι φωτογραφίες συμπιέζονται στο τηλέφωνο πριν ανέβουν και αποθηκεύονται με το δελτίο, ώστε το αρχείο να κρατά την ίδια την εικόνα.",
    f3t: "Υπογεγραμμένη έγκριση",
    f3d:
      "Οι εργαζόμενοι υποβάλλουν και οι επιβλέποντες υπογράφουν. Το δελτίο δείχνει αν είναι σε εκκρεμότητα, υπογεγραμμένο ή ολοκληρωμένο.",
    f4t: "Πλαίσιο εργοταξίου",
    f4d:
      "Καιρός και θερμοκρασία σε κάθε δελτίο, με τη διεύθυνση και τις συντεταγμένες του έργου από το αρχείο του έργου.",
    f5t: "Δομημένα συνεργεία και υλικά",
    f5d:
      "Προσωπικό ανά ειδικότητα, εξοπλισμός ανά ώρα, υλικά με ποσότητα και μονάδα. Κάθε πεδίο παίρνει αριθμό ή επιλογή από λίστα, όχι μια παράγραφο κειμένου.",
    f6t: "Αναφορές PDF",
    f6d: "Τα ημερήσια δελτία εξάγονται σε PDF για το αρχείο, τον ιδιοκτήτη ή τον πελάτη.",
    f7t: "Ειδοποιήσεις email",
    f7d:
      "Το γραφείο παίρνει email όταν ένα δελτίο υπογραφεί, απορριφθεί ή ολοκληρωθεί, και η τελική αναφορά φτάνει με το PDF συνημμένο.",
    howTitle: "Από το εργοτάξιο στην υπογραφή σε τρία βήματα",
    s1t: "Το καταγράφεις στο εργοτάξιο",
    s1d:
      "Δύο λεπτά στο τέλος της βάρδιας: τι έγινε, ποιοι ήταν εκεί, οι φωτογραφίες, ο καιρός.",
    s1img: "/screenshots/v2/phone.png",
    s2t: "Συγχρονίζεται μόνο του",
    s2d:
      "Τα δελτία περιμένουν στη συσκευή όσο δεν έχεις σύνδεση και συγχρονίζονται όταν επιστρέψει.",
    s2img: "/screenshots/v2/tablet.png",
    s3t: "Υπογραφή και αρχειοθέτηση",
    s3d:
      "Ο επιβλέπων ελέγχει και υπογράφει, και το δελτίο μένει στο αρχείο.",
    s3img: "/screenshots/14-signatures.png",
    rolesTitle: "Τι βλέπει ο καθένας",
    r1t: "Εργαζόμενος",
    r1d:
      "Μεγάλα κουμπιά και υψηλή αντίθεση, με καταγραφή χωρίς σύνδεση. Η βάρδια μπαίνει χωρίς να περιμένει σήμα.",
    r2t: "Επιβλέπων έργου",
    r2d:
      "Ένα ταμπλό με τα δελτία που περιμένουν υπογραφή και όσα έχουν υπογραφεί.",
    r3t: "Διαχειριστής και γραφείο",
    r3d:
      "Έργα, χρήστες, σχέδια και όλο το ιστορικό, σε ένα μέρος.",
    offlineTitle: "Το δελτίο τελειώνει πριν φύγει το βαν.",
    offlineBody:
      "Υπόγεια, ορύγματα και ημιτελείς όροφοι δεν έχουν σήμα. Το δελτίο και οι φωτογραφίες μένουν στο τηλέφωνο και συγχρονίζονται με το επόμενο σήμα, ώστε το γραφείο να πάρει ό,τι γράφτηκε στο εργοτάξιο.",
    offlineList: [
      "Τα εκκρεμή δελτία επιβιώνουν από κλείσιμο της εφαρμογής",
      "Οι φωτογραφίες περιμένουν μαζί με το δελτίο",
      "Ο συγχρονισμός ξεκινά μόλις επιστρέψει το δίκτυο",
    ],
    trustBadge: "Τι κρατά το αρχείο ακέραιο",
    trustTitle: "Το αρχείο μένει εκεί και μετά από χρόνια.",
    trustSub:
      "Ένα υπογεγραμμένο δελτίο εργασίας είναι νομικό αρχείο, και η εφαρμογή το αντιμετωπίζει έτσι.",
    trust1t: "Υπογραφή, μετά κλείδωμα",
    trust1d:
      "Ένα ολοκληρωμένο δελτίο με δύο υπογραφές κλειδώνει. Τίποτα μέσα του δεν αλλάζει ή διαγράφεται μετά, και οι υπογραφές μένουν πάνω στο αρχείο.",
    trust2t: "Τα δεδομένα σου ανήκουν",
    trust2d:
      "Κάθε αρχείο εξάγεται ή διαγράφεται κατόπιν αιτήματος. Τα δεδομένα του έργου δεν πωλούνται και δεν δίνονται σε τρίτους.",
    trust3t: "Προστασία σε μεταφορά και αποθήκευση",
    trust3d:
      "Οι κωδικοί είναι κρυπτογραφημένοι με bcrypt και η πρόσβαση βασίζεται σε ρόλους: εργαζόμενος, επιβλέπων και γραφείο βλέπουν μόνο τα δικά τους έργα και δελτία.",
    trust4t: "Χωρίς σύνδεση εξ ορισμού",
    trust4d:
      "Δελτία και φωτογραφίες περιμένουν στη συσκευή και συγχρονίζονται όταν επιστρέψει το σήμα, ώστε το αρχείο να βγει ακέραιο και από μια μέρα χωρίς δίκτυο.",
    statsTitle: "Αριθμοί από την εφαρμογή",
    stats1v: "~2 λεπτά",
    stats1l: "ανά δελτίο τέλους βάρδιας",
    stats2v: "3",
    stats2l: "ρόλοι, ο καθένας με τη δική του όψη",
    stats3v: "Χωρίς σύνδεση",
    stats3l: "τα δελτία περιμένουν στη συσκευή και συγχρονίζονται",
    ctaTitle: "Το πρώτο δελτίο την ίδια μέρα.",
    ctaSub:
      "Το Sitely στήνεται ανά οργάνωση. Στείλτε αίτημα και η πρόσκληση φτάνει με email.",
    footerTagline: "Ημερήσια αρχεία έργου, υπογεγραμμένα και καταχωρημένα.",
    footerRights: "Sitely — Ημερολόγιο Εργοταξίου.",
  },
} as const

const LANG_KEY = "sitely-lang"

export default function LandingPage() {
  const [lang, setLang] = useState<Lang>("en")
  const [authed, setAuthed] = useState(false)

  useEffect(() => {
    // ?lang=el|en deep-link wins; otherwise the saved preference.
    const fromUrl = new URLSearchParams(window.location.search).get("lang")
    const saved = window.localStorage.getItem(LANG_KEY)
    const initial: Lang = fromUrl === "el" || fromUrl === "en" ? fromUrl : saved === "el" || saved === "en" ? saved : "en"
    setLang(initial)
    document.documentElement.lang = initial
  }, [])

  useEffect(() => {
    apiFetch("/api/auth/me")
      .then((res) => res.ok && setAuthed(true))
      .catch(() => {})
  }, [])

  const t = copy[lang]
  const chooseLang = (next: Lang) => {
    setLang(next)
    window.localStorage.setItem(LANG_KEY, next)
    document.documentElement.lang = next
  }

  const features = [
    { icon: WifiOff, title: t.f1t, desc: t.f1d },
    { icon: Camera, title: t.f2t, desc: t.f2d },
    { icon: ClipboardCheck, title: t.f3t, desc: t.f3d },
    { icon: CloudSun, title: t.f4t, desc: t.f4d },
    { icon: Users, title: t.f5t, desc: t.f5d },
    { icon: FileDown, title: t.f6t, desc: t.f6d },
    { icon: Mail, title: t.f7t, desc: t.f7d },
    { icon: UserPlus, title: t.f8t, desc: t.f8d, isNew: true },
    { icon: Building2, title: t.f9t, desc: t.f9d },
  ]

  const deviceScreens = [
    { icon: Smartphone, img: "/screenshots/v2/phone.png", width: 785, height: 1700, ...t.devices[0] },
    { icon: Tablet, img: "/screenshots/v2/tablet.png", width: 1600, height: 1112, ...t.devices[1] },
    { icon: Monitor, img: "/screenshots/v2/desktop.png", width: 1800, height: 1125, ...t.devices[2] },
  ]

  const steps = [
    { n: "01", title: t.s1t, desc: t.s1d, img: t.s1img },
    { n: "02", title: t.s2t, desc: t.s2d, img: t.s2img },
    { n: "03", title: t.s3t, desc: t.s3d, img: t.s3img },
  ]

  const roles = [
    {
      icon: HardHat,
      title: t.r1t,
      desc: t.r1d,
    },
    {
      icon: ShieldCheck,
      title: t.r2t,
      desc: t.r2d,
    },
    {
      icon: MapPin,
      title: t.r3t,
      desc: t.r3d,
    },
  ]

  return (
    <div className="scroll-smooth bg-background text-foreground">
      <div className="hazard-stripe h-1.5" />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur">
        <div className="container flex items-center justify-between gap-4 px-4 py-3">
          <Link href="/" className="flex items-center gap-2" aria-label={t.brand}>
            <Image
              src="/sitely-logo.png"
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 rounded-md"
            />
            <span className="hidden font-display text-sm font-semibold uppercase tracking-wider sm:inline">
              Sitely
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {(
              [
                ["#features", t.nav.features],
                ["#devices", t.nav.devices],
                ["#how", t.nav.how],
                ["#trust", t.nav.trust],
              ] as const
            ).map(([href, label]) => (
              <Button key={href} variant="ghost" size="sm" asChild>
                <a href={href}>{label}</a>
              </Button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div
              className="flex items-center rounded-md border bg-card p-0.5"
              role="group"
              aria-label="Language"
            >
              {(["en", "el"] as const).map((code) => (
                <button
                  key={code}
                  onClick={() => chooseLang(code)}
                  className={`rounded-sm px-2.5 py-1 text-xs font-semibold uppercase transition-colors ${
                    lang === code
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  aria-pressed={lang === code}
                >
                  {code === "en" ? "EN" : "ΕΛ"}
                </button>
              ))}
            </div>
            <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
              <Link href="/login">{t.signIn}</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href={authed ? "/app" : "/signup"}>
                {authed ? t.openDashboard : t.getStarted}
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero — the site's own drawing (Site 4, elevation A–A), not a stock photo */}
      <main id="main" className="scroll-smooth">
        <section className="relative isolate overflow-hidden border-b border-border">
        {/* The hero's only image, and it is vector: crisp at any density, no shoot */}
        {/* Two inks, one geometry: the paper print for light, the light-ink variant for
            the asphalt ground. Class-based (not prefers-color-scheme) because the theme
            toggle is class-based. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/elevation-site4.svg"
          alt=""
          aria-hidden
          width={1000}
          height={860}
          className="pointer-events-none absolute top-1/2 -z-10 w-[150%] max-w-none -translate-y-1/2 opacity-25 -right-[30%] lg:w-[61%] lg:max-w-[900px] lg:opacity-100 lg:right-0 lg:translate-x-[3.5%] dark:hidden"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/elevation-site4-dark.svg"
          alt=""
          aria-hidden
          width={1000}
          height={860}
          className="pointer-events-none absolute top-1/2 -z-10 hidden w-[150%] max-w-none -translate-y-1/2 opacity-25 -right-[30%] dark:block lg:w-[61%] lg:max-w-[900px] lg:opacity-100 lg:right-0 lg:translate-x-[3.5%]"
        />
        {/* Paper washes: the copy column never sits on the drawing */}
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background/90 to-background/60 lg:bg-gradient-to-r lg:from-background lg:via-background/90 lg:via-[58%] lg:to-transparent"
          aria-hidden
        />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

        <div className="container relative flex min-h-[600px] items-center px-4 py-20 lg:min-h-[760px]">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-background/80 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-foreground backdrop-blur">
              <WifiOff className="h-3.5 w-3.5" aria-hidden />
              {t.heroBadge}
            </p>
            <h1 className="mt-5 font-display text-4xl font-bold uppercase leading-tight tracking-wide sm:text-5xl lg:text-6xl">
              {t.heroTitle}
            </h1>
            <p className="mt-5 max-w-lg text-lg font-medium text-foreground">{t.heroSub}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" asChild>
                <Link href={authed ? "/app" : "/sample-log"}>
                  {authed ? t.openDashboard : t.sampleCta}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              {!authed && (
                <Button size="lg" variant="outline" asChild>
                  <Link href="/signup">{t.heroCta}</Link>
                </Button>
              )}
              <a
                href="#how"
                className="text-sm font-semibold text-foreground underline-offset-4 hover:underline"
              >
                {t.heroSecondary}
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {t.trust.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="hazard-stripe absolute inset-x-0 bottom-0 h-1.5" />
      </section>

      {/* Product showcase — the actual app, in the app's own design language */}
      <section id="product" className="container scroll-mt-24 px-4 py-16 md:py-24">
        <div className="grid items-center gap-12 md:grid-cols-2 lg:gap-16">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-foreground">
              {t.productBadge}
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold uppercase leading-tight tracking-wide sm:text-4xl">
              {t.productTitle}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">{t.productSub}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" asChild>
                <Link href={authed ? "/app" : "/signup"}>
                  {authed ? t.openDashboard : t.heroCta}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* The app itself, on a phone */}
          <div className="relative mx-auto w-full max-w-[280px]">
            <div className="absolute -inset-8 rounded-full bg-primary/10 blur-3xl" aria-hidden />
            <div className="relative rounded-[2.6rem] border-[10px] border-foreground/85 bg-foreground shadow-2xl">
              <div className="overflow-hidden rounded-[2rem] bg-background">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/screenshots/v2/phone.png"
                  alt="Sitely on a phone: choosing the site at the start of the end-of-shift log"
                  width={785}
                  height={1700}
                  loading="lazy"
                  className="block h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Devices — one record, three sizes */}
      <section id="devices" className="border-y border-border bg-muted/40">
        <div className="container scroll-mt-24 px-4 py-16 md:py-24">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-foreground">
              <Smartphone className="h-3.5 w-3.5" aria-hidden />
              {t.devicesBadge}
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold uppercase leading-tight tracking-wide sm:text-4xl">
              {t.devicesTitle}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">{t.devicesSub}</p>
          </div>

          <div className="mt-12 grid items-start gap-10 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] md:gap-8">
            {deviceScreens.map(({ icon: Icon, name, title, desc, img, width, height }, i) => (
              <figure
                key={name}
                className={[
                  "flex flex-col",
                  i === 0
                    ? "w-full max-w-[540px] md:col-start-1 md:row-span-2 md:row-start-1 md:self-center"
                    : i === 1
                      ? "md:col-start-2 md:row-start-1"
                      : "md:col-start-2 md:row-start-2",
                ].join(" ")}
              >
                <div className="overflow-hidden rounded-lg border border-border/70 bg-background shadow-lg">
                  <div className="flex items-center gap-2 border-b border-border/60 bg-card px-3 py-2">
                    <Icon className="h-4 w-4 text-primary" aria-hidden />
                    <span className="font-display text-[11px] font-bold uppercase tracking-widest">
                      {name}
                    </span>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img}
                    alt={`Sitely on ${name}: ${title}`}
                    width={width}
                    height={height}
                    loading="lazy"
                    className="block h-auto w-full"
                  />
                </div>
                <figcaption className="mt-4">
                  <h3 className="font-display text-lg font-semibold uppercase tracking-wide">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <p className="mt-10 flex items-start gap-2 text-sm text-muted-foreground">
            <Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
            {t.platformLine}
          </p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container scroll-mt-24 px-4 py-16 md:py-24">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold uppercase tracking-wide">
            {t.featuresTitle}
          </h2>
          <p className="mt-3 text-muted-foreground">{t.featuresSub}</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc, isNew }) => (
            <div
              key={title}
              className="group rounded-md border bg-card p-6 transition-shadow hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/15 text-primary ring-1 ring-primary/30">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                {isNew && (
                  <span className="rounded-sm bg-primary px-2 py-0.5 font-display text-[10px] font-bold uppercase tracking-widest text-primary-foreground">
                    New
                  </span>
                )}
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold uppercase tracking-wide">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="border-y border-border bg-muted/40">
        <div className="container scroll-mt-24 px-4 py-16 md:py-24">
          <h2 className="max-w-2xl font-display text-3xl font-bold uppercase tracking-wide">
            {t.howTitle}
          </h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.n} className="relative">
                {i < steps.length - 1 && (
                  <ArrowRight
                    className="absolute -right-4 top-6 hidden h-5 w-5 text-muted-foreground/50 md:block"
                    aria-hidden
                  />
                )}
                <div className="flex h-full flex-col rounded-md border bg-card p-6">
                  <p className="font-display text-4xl font-bold text-[hsl(45_90%_35%)]">{step.n}</p>
                  <h3 className="mt-3 font-display text-lg font-semibold uppercase tracking-wide">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.desc}
                  </p>
                  <div className="mt-4 overflow-hidden rounded-md border border-border/60 bg-muted/40">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={step.img}
                      alt={step.title}
                      loading="lazy"
                      className="h-auto w-full object-cover"
                    />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Roles */}
      <section id="roles" className="container scroll-mt-24 px-4 py-16 md:py-24">
        <h2 className="max-w-2xl font-display text-3xl font-bold uppercase tracking-wide">
          {t.rolesTitle}
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {roles.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-md border-t-4 border-t-primary bg-card p-6 shadow-sm"
            >
              <Icon className="h-6 w-6 text-primary" aria-hidden />
              <h3 className="mt-4 font-display text-lg font-semibold uppercase tracking-wide">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust — the record is the product */}
      <section id="trust" className="container scroll-mt-24 px-4 py-16 md:py-24">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-foreground">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
            {t.trustBadge}
          </p>
          <h2 className="mt-5 font-display text-3xl font-bold uppercase leading-tight tracking-wide sm:text-4xl">
            {t.trustTitle}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">{t.trustSub}</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Lock, title: t.trust1t, desc: t.trust1d },
            { icon: Database, title: t.trust2t, desc: t.trust2d },
            { icon: ShieldCheck, title: t.trust3t, desc: t.trust3d },
            { icon: WifiOff, title: t.trust4t, desc: t.trust4d },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-md border bg-card p-6 shadow-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/15 text-primary ring-1 ring-primary/30">
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold uppercase tracking-wide">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Offline highlight */}
      <section className="border-y border-border bg-foreground text-background">
        <div className="blueprint-grid blueprint-grid-inverse container px-4 py-16 md:py-24">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-background/20 bg-background/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest">
                <WifiOff className="h-3.5 w-3.5" aria-hidden />
                Offline-first
              </p>
              <h2 className="mt-5 font-display text-3xl font-bold uppercase tracking-wide">
                {t.offlineTitle}
              </h2>
              <p className="mt-4 leading-relaxed text-background/80">{t.offlineBody}</p>
            </div>
            <ul className="space-y-3">
              {t.offlineList.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-md border border-background/15 bg-background/5 p-4"
                >
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <ArrowRight className="h-3 w-3" aria-hidden />
                  </span>
                  <span className="text-sm font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Stats band — honest numbers */}
      <section
        aria-label={t.statsTitle}
        className="border-b border-border bg-muted/40"
      >
        <div className="container px-4 py-12 md:py-16">
          <h2 className="sr-only">{t.statsTitle}</h2>
          <dl className="grid gap-8 text-center sm:grid-cols-3">
            {[
              { v: t.stats1v, l: t.stats1l, icon: Timer },
              { v: t.stats2v, l: t.stats2l, icon: Smartphone },
              { v: t.stats3v, l: t.stats3l, icon: WifiOff },
            ].map(({ v, l, icon: Icon }) => (
              <div key={l}>
                <Icon
                  className="mx-auto h-5 w-5 text-primary"
                  aria-hidden
                />
                <dd className="mt-3 font-display text-4xl font-bold uppercase tracking-wide">
                  {v}
                </dd>
                <dt className="mt-1 text-sm font-medium text-muted-foreground">
                  {l}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* CTA band */}
      <section className="relative overflow-hidden">
        <div className="hazard-stripe h-2" />
        <div className="container px-4 py-16 text-center md:py-20">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold uppercase tracking-wide sm:text-4xl">
            {t.ctaTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted-foreground">{t.ctaSub}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" asChild>
              <Link href={authed ? "/app" : "/signup"}>
                {authed ? t.openDashboard : t.heroCta}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/login">{t.signIn}</Link>
            </Button>
          </div>
        </div>
      </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/40">
        <div className="container flex flex-col items-center gap-4 px-4 py-10 text-center">
          <div className="flex items-center gap-2">
            <Image
              src="/sitely-logo.png"
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 rounded-md"
            />
            <span className="font-display text-sm font-semibold uppercase tracking-wider">
              Sitely
            </span>
          </div>
          <p className="text-sm text-muted-foreground">{t.footerTagline}</p>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/login" className="text-muted-foreground hover:text-foreground">
              {t.signIn}
            </Link>
            <Link href="/signup" className="text-muted-foreground hover:text-foreground">
              {t.getStarted}
            </Link>
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <Languages className="h-3.5 w-3.5" aria-hidden />
              EN · ΕΛ
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {t.footerRights}
          </p>
        </div>
      </footer>
    </div>
  )
}
