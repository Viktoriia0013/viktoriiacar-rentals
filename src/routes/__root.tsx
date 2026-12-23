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
              header > div{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
              header a{text-decoration:none}
              header nav[aria-label="Sections"]{display:none}
              @media (min-width:768px){header nav[aria-label="Sections"]{display:flex;align-items:center;gap:20px}}
              nav[aria-label="Languages"]{display:flex;align-items:center;gap:2px;padding:4px;border-radius:999px;flex:none}
              nav[aria-label="Languages"] a{display:inline-flex;align-items:center;justify-content:center;min-width:36px;min-height:36px;padding:0 10px;border-radius:999px;text-decoration:none}
              nav[aria-label="Languages"] a[aria-current="page"]{background:#0e2744;color:#fffdf9}
              #faq button{display:flex;width:100%;align-items:center;justify-content:space-between;gap:16px;text-align:left;background:transparent;border:0;padding:16px 0}
              #faq button span:last-child{margin-left:auto;flex:none}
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
