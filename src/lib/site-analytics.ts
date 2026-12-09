import { supabase } from "@/lib/supabase";

type VisitContext = { pagePath: string; propertyId?: string | null; propertyTitle?: string | null };

function getVisitorId() {
  const key = "ibd_analytics_visitor";
  let id = localStorage.getItem(key);
  if (!id) { id = crypto.randomUUID(); localStorage.setItem(key, id); }
  return id;
}

function getDevice() {
  const ua = navigator.userAgent;
  const deviceType = /tablet|ipad/i.test(ua) ? "tablet" : /mobile|android|iphone/i.test(ua) ? "celular" : "computador";
  const browser = /Edg\//.test(ua) ? "Edge" : /Firefox\//.test(ua) ? "Firefox" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "Outro";
  const os = /Windows/i.test(ua) ? "Windows" : /Android/i.test(ua) ? "Android" : /iPhone|iPad|iPod/i.test(ua) ? "iOS" : /Mac OS/i.test(ua) ? "macOS" : /Linux/i.test(ua) ? "Linux" : "Outro";
  return { deviceType, browser, os };
}

function getSource(referrer: string) {
  if (!referrer) return "Acesso direto";
  try {
    const host = new URL(referrer).hostname.toLowerCase();
    if (host.includes("google.")) return "Google";
    if (host.includes("instagram.")) return "Instagram";
    if (host.includes("facebook.") || host.includes("fb.")) return "Facebook";
    if (host.includes("whatsapp.")) return "WhatsApp";
    if (host.includes("tiktok.")) return "TikTok";
    return host.replace(/^www\./, "");
  } catch { return "Outro"; }
}

export function trackSiteVisit(context: VisitContext) {
  if (typeof window === "undefined") return () => {};
  const startedAt = Date.now();
  const visitId = crypto.randomUUID();
  const sessionId = sessionStorage.getItem("ibd_analytics_session") || crypto.randomUUID();
  sessionStorage.setItem("ibd_analytics_session", sessionId);
  const visitorId = getVisitorId();
  const referrer = document.referrer || "";
  const device = getDevice();
  let location: { city?: string; region?: string; country?: string } = {};
  let finished = false;

  const send = async (durationSeconds: number) => {
    const payload = {
      visit_id: visitId, session_id: sessionId, visitor_id: visitorId,
      page_path: context.pagePath, property_id: context.propertyId || null,
      property_title: context.propertyTitle || null, referrer: referrer || null,
      source: getSource(referrer), device_type: device.deviceType,
      browser: device.browser, operating_system: device.os,
      language: navigator.language || null, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || null,
      screen_size: `${window.screen.width}x${window.screen.height}`,
      city: location.city || null, region: location.region || null, country: location.country || null,
      duration_seconds: durationSeconds,
    };
    const { error } = await supabase.rpc("record_detailed_site_visit", { p_payload: payload });
    if (error) console.warn("Não foi possível registrar a estatística detalhada.", error.message);
  };

  void (async () => {
    try {
      const response = await fetch("https://ipapi.co/json/", { headers: { Accept: "application/json" } });
      if (response.ok) {
        const data = await response.json();
        location = { city: data.city || undefined, region: data.region || undefined, country: data.country_name || undefined };
      }
    } catch { /* A localização é opcional; a visita continua sendo registrada. */ }
    if (!finished) void send(0);
    else void send(Math.max(0, Math.round((Date.now() - startedAt) / 1000)));
  })();

  const finish = () => {
    if (finished) return;
    finished = true;
    void send(Math.max(0, Math.round((Date.now() - startedAt) / 1000)));
  };
  const onVisibility = () => { if (document.visibilityState === "hidden") finish(); };
  window.addEventListener("pagehide", finish);
  document.addEventListener("visibilitychange", onVisibility);
  return () => {
    finish();
    window.removeEventListener("pagehide", finish);
    document.removeEventListener("visibilitychange", onVisibility);
  };
}
