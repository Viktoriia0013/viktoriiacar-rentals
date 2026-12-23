import { createRootRoute, HeadContent, Outlet, Scripts, useRouterState } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0e2744" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,620&family=Outfit:wght@400;500;600&display=swap",
      },
    ],
  }),
  component: function Root() {
    const path = useRouterState({ select: (state) => state.location.pathname });
    const lang = path.startsWith("/ru") ? "ru" : path.startsWith("/ua") ? "uk" : path.startsWith("/pl") ? "pl" : "en";
    return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: `
              header > div{display:flex !important;align-items:center !important;justify-content:space-between !important;gap:12px !important;flex-wrap:wrap !important}
              header a{text-decoration:none}
              header nav[aria-label="Sections"]{display:none}
              @media (min-width:768px){header nav[aria-label="Sections"]{display:flex !important;align-items:center;gap:20px}}
              nav[aria-label="Languages"]{display:inline-block !important;width:auto !important;max-width:max-content !important;padding:0 !important;margin:0 !important;border:0 !important;background:transparent !important;white-space:normal !important}
              nav[aria-label="Languages"] a{display:inline-block !important;margin:0 6px 0 0 !important;padding:8px 12px !important;border-radius:999px !important;text-decoration:none !important;border:1px solid #e4dccf !important;background:#fffdf9 !important;color:#5c6675 !important;font-size:12px !important;font-weight:600 !important;line-height:1 !important;min-width:42px !important;text-align:center !important;box-sizing:border-box !important}
              nav[aria-label="Languages"] a:last-child{margin-right:0 !important}
              nav[aria-label="Languages"] a[aria-current="page"]{background:#0e2744 !important;color:#fffdf9 !important;border-color:#0e2744 !important}
              #faq button{display:table !important;width:100% !important;table-layout:fixed !important;border:0 !important;background:transparent !important;padding:16px 0 !important;text-align:left !important}
              #faq button span:first-child{display:table-cell !important;width:auto !important;text-align:left !important;vertical-align:middle !important;padding-right:16px !important}
              #faq button span:last-child{display:table-cell !important;width:28px !important;text-align:right !important;vertical-align:middle !important;color:#b8893d !important;white-space:nowrap !important}
            `,
          }}
        />
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
    );
  },
});
