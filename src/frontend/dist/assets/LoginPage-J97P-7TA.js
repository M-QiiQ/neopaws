import { u as useInternetIdentity, j as jsxRuntimeExports, N as Navigate } from "./index-vZoxZKiR.js";
import { c as createLucideIcon, P as PawPrint, B as Button } from "./paw-print-C6TxORVc.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
function LoginPage() {
  const { login, isLoggingIn, isInitializing, isAuthenticated } = useInternetIdentity();
  if (isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Navigate, { to: "/dashboard" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen flex flex-col items-center justify-center px-4 bg-background",
      "data-ocid": "login.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 overflow-hidden pointer-events-none",
            "aria-hidden": "true",
            children: [
              "star1",
              "paw2",
              "sparkle3",
              "star4",
              "dog5",
              "dragon6",
              "star7",
              "bow8"
            ].map((key, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "absolute text-2xl md:text-3xl opacity-30 animate-bounce",
                style: {
                  left: `${10 + i * 13 % 85}%`,
                  top: `${8 + i * 17 % 80}%`,
                  animationDelay: `${i * 0.4}s`,
                  animationDuration: `${2 + i % 3}s`
                },
                children: ["⭐", "🐾", "✨", "🌟", "🐶", "🐉", "⭐", "🎀"][i]
              },
              key
            ))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 w-full max-w-md", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bubble-card text-center space-y-6 border-4 border-primary/30 shadow-2xl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 rounded-full flex items-center justify-center shadow-xl border-4 border-primary/20 bg-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PawPrint, { className: "w-12 h-12 text-white" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-black text-5xl tracking-tight", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Neo" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-secondary", children: "Paws" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-base mt-1", children: "Your magical virtual pet world!" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: [
              { icon: "🐾", label: "Adopt Pets" },
              { icon: "🎮", label: "Play Games" },
              { icon: "🎒", label: "Collect Items" }
            ].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "bg-muted/40 rounded-2xl p-3 flex flex-col items-center gap-1 border-2 border-border",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: f.icon }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-xs text-center", children: f.label })
                ]
              },
              f.label
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: () => login(),
                disabled: isLoggingIn || isInitializing,
                className: "bubble-button w-full text-base bg-primary text-primary-foreground",
                "data-ocid": "login.submit_button",
                children: isLoggingIn ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "animate-spin", children: "🐾" }),
                  " Logging in..."
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-5 h-5" }),
                  " Sign In with Internet Identity"
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Secure, private login — no password needed" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center gap-3 mt-4", children: ["s1", "s2", "s3", "s4", "s5"].map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-5 h-5 text-accent fill-accent" }, id)) })
        ] })
      ]
    }
  );
}
export {
  LoginPage as default
};
