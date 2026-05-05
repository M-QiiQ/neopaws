import { j as jsxRuntimeExports, r as reactExports, L as LoadingSpinner, b as ue } from "./index-vZoxZKiR.js";
import { a as useActivePet, d as useAdoptPet, e as useCustomizePet, f as PetSpecies, g as PetColor, h as PetAccessory, L as Layout, P as PetSprite } from "./Layout-B5m4z1RK.js";
import { B as Badge } from "./badge-Brk3MK5s.js";
import { c as createLucideIcon, a as cn, b as createSlot, B as Button } from "./paw-print-C6TxORVc.js";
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
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
];
const Pencil = createLucideIcon("pencil", __iconNode);
function Input({ className, type, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "input",
    {
      type,
      "data-slot": "input",
      className: cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      ),
      ...props
    }
  );
}
var NODES = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
];
var Primitive = NODES.reduce((primitive, node) => {
  const Slot = createSlot(`Primitive.${node}`);
  const Node = reactExports.forwardRef((props, forwardedRef) => {
    const { asChild, ...primitiveProps } = props;
    const Comp = asChild ? Slot : node;
    if (typeof window !== "undefined") {
      window[Symbol.for("radix-ui")] = true;
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Comp, { ...primitiveProps, ref: forwardedRef });
  });
  Node.displayName = `Primitive.${node}`;
  return { ...primitive, [node]: Node };
}, {});
var NAME = "Label";
var Label$1 = reactExports.forwardRef((props, forwardedRef) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.label,
    {
      ...props,
      ref: forwardedRef,
      onMouseDown: (event) => {
        var _a;
        const target = event.target;
        if (target.closest("button, input, select, textarea")) return;
        (_a = props.onMouseDown) == null ? void 0 : _a.call(props, event);
        if (!event.defaultPrevented && event.detail > 1) event.preventDefault();
      }
    }
  );
});
Label$1.displayName = NAME;
var Root = Label$1;
function Label({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "label",
      className: cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      ),
      ...props
    }
  );
}
const ALL_SPECIES = Object.values(PetSpecies);
const ALL_COLORS = Object.values(PetColor);
const ALL_ACCESSORIES = Object.values(PetAccessory);
const colorDot = {
  [PetColor.Red]: "oklch(0.6 0.26 28)",
  [PetColor.Blue]: "oklch(0.55 0.24 240)",
  [PetColor.Green]: "oklch(0.58 0.22 145)",
  [PetColor.Yellow]: "oklch(0.82 0.22 95)",
  [PetColor.Purple]: "oklch(0.52 0.28 290)",
  [PetColor.Pink]: "oklch(0.68 0.26 355)"
};
function PetsPage() {
  const { data: pet, isLoading } = useActivePet();
  const adoptMutation = useAdoptPet();
  const customizeMutation = useCustomizePet();
  const [petName, setPetName] = reactExports.useState("");
  const [selectedSpecies, setSelectedSpecies] = reactExports.useState(
    PetSpecies.Kacheek
  );
  const [selectedColor, setSelectedColor] = reactExports.useState(PetColor.Blue);
  const [selectedAccessory, setSelectedAccessory] = reactExports.useState(
    PetAccessory.None
  );
  const [isEditing, setIsEditing] = reactExports.useState(false);
  async function handleAdopt() {
    if (!petName.trim()) {
      ue.error("Give your pet a name first!");
      return;
    }
    const ok = await adoptMutation.mutateAsync({
      name: petName.trim(),
      species: selectedSpecies,
      color: selectedColor
    });
    if (ok) ue.success(`${petName} has been adopted! 🎉`);
    else ue.error("Could not adopt pet. You may already have one!");
  }
  async function handleCustomize() {
    const ok = await customizeMutation.mutateAsync({
      color: selectedColor,
      accessory: selectedAccessory,
      name: petName.trim() || void 0
    });
    if (ok) {
      ue.success("Pet customized! 🎨");
      setIsEditing(false);
    } else ue.error("Customization failed.");
  }
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center items-center h-64", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "lg", text: "Loading your pet..." }) }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto", "data-ocid": "pets.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-black text-3xl mb-6 flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "🐾" }),
      pet ? "My Pet" : "Adopt a Pet"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bubble-card border-4 flex flex-col items-center gap-6",
          style: { borderColor: "oklch(0.55 0.33 334 / 0.35)" },
          "data-ocid": "pets.preview_card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-xl self-start", children: pet && !isEditing ? "🎨 Your Pet" : "👁️ Preview" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              PetSprite,
              {
                species: pet && !isEditing ? pet.species : selectedSpecies,
                color: pet && !isEditing ? pet.color : selectedColor,
                accessory: pet && !isEditing ? pet.accessory : selectedAccessory,
                size: "xl",
                animated: true
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-black text-2xl", children: pet && !isEditing ? pet.name : petName || "?" }),
              pet && !isEditing && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mt-2 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "rounded-full border-2 font-bold",
                    children: pet.species
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "rounded-full border-2 font-bold",
                    children: pet.color
                  }
                ),
                pet.accessory !== PetAccessory.None && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "rounded-full border-2 font-bold",
                    children: pet.accessory
                  }
                )
              ] })
            ] }),
            pet && !isEditing && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                className: "bubble-button w-full",
                style: {
                  background: "oklch(var(--primary))",
                  color: "white",
                  borderColor: "oklch(0.4 0.3 240)"
                },
                onClick: () => {
                  setSelectedColor(pet.color);
                  setSelectedAccessory(pet.accessory);
                  setPetName(pet.name);
                  setIsEditing(true);
                },
                "data-ocid": "pets.edit_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-4 h-4 mr-2" }),
                  " Customize Pet"
                ]
              }
            )
          ]
        }
      ),
      (!pet || isEditing) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bubble-card border-4",
          style: { borderColor: "oklch(0.5 0.27 240 / 0.3)" },
          "data-ocid": "pets.form_card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-xl mb-5", children: pet ? "🎨 Customize" : "🐾 Adopt Your Pet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display font-bold", children: "Pet Name" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: petName,
                    onChange: (e) => setPetName(e.target.value),
                    placeholder: pet ? pet.name : "Give your pet a name...",
                    maxLength: 24,
                    className: "rounded-2xl border-2 font-body",
                    "data-ocid": "pets.name_input"
                  }
                )
              ] }),
              !pet && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display font-bold", children: "Species" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: ALL_SPECIES.map((sp) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSelectedSpecies(sp),
                    className: `rounded-2xl p-2 border-2 font-display font-bold text-xs transition-smooth hover:scale-105 ${selectedSpecies === sp ? "border-primary bg-primary/15" : "border-border bg-muted/40 hover:border-primary/40"}`,
                    "data-ocid": `pets.species_${sp.toLowerCase()}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        PetSprite,
                        {
                          species: sp,
                          color: selectedColor,
                          size: "sm",
                          className: "mx-auto mb-1"
                        }
                      ),
                      sp
                    ]
                  },
                  sp
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display font-bold", children: "Color" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: ALL_COLORS.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSelectedColor(c),
                    className: `w-9 h-9 rounded-full border-4 transition-smooth hover:scale-110 ${selectedColor === c ? "border-foreground scale-110" : "border-border"}`,
                    style: { background: colorDot[c] },
                    title: c,
                    "data-ocid": `pets.color_${c.toLowerCase()}`
                  },
                  c
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display font-bold", children: "Accessory" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: ALL_ACCESSORIES.map((acc) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSelectedAccessory(acc),
                    className: `px-3 py-1.5 rounded-full border-2 font-display font-bold text-xs transition-smooth hover:scale-105 ${selectedAccessory === acc ? "border-primary bg-primary/15" : "border-border bg-muted/40"}`,
                    "data-ocid": `pets.accessory_${acc.toLowerCase()}`,
                    children: acc === PetAccessory.None ? "None" : acc
                  },
                  acc
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-2", children: [
                pet && isEditing && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    className: "rounded-full border-2 font-bold flex-1",
                    onClick: () => setIsEditing(false),
                    "data-ocid": "pets.cancel_button",
                    children: "Cancel"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    className: "bubble-button flex-1",
                    style: {
                      background: "oklch(var(--primary))",
                      color: "white",
                      borderColor: "oklch(0.4 0.3 240)"
                    },
                    onClick: pet ? handleCustomize : handleAdopt,
                    disabled: adoptMutation.isPending || customizeMutation.isPending,
                    "data-ocid": pet ? "pets.save_button" : "pets.adopt_submit_button",
                    children: adoptMutation.isPending || customizeMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "animate-spin", children: "🐾" }) : pet ? "Save Changes" : "Adopt Pet 🐾"
                  }
                )
              ] })
            ] })
          ]
        }
      ),
      pet && !isEditing && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bubble-card border-4",
          style: { borderColor: "oklch(0.65 0.24 131 / 0.3)" },
          "data-ocid": "pets.stats_card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-xl mb-4", children: "📊 Pet Stats" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: [
              {
                label: "❤️ Health",
                value: Number(pet.stats.health),
                color: "oklch(0.6 0.26 28)"
              },
              {
                label: "★ Happiness",
                value: Number(pet.stats.happiness),
                color: "oklch(0.75 0.22 70)"
              },
              {
                label: "🍞 Hunger",
                value: 100 - Number(pet.stats.hunger),
                color: "oklch(0.65 0.24 131)"
              },
              {
                label: "⭐ Level",
                value: Number(pet.stats.level),
                color: "oklch(0.5 0.27 240)",
                max: 50
              }
            ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-display font-bold text-sm mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: stat.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  stat.value,
                  stat.max ? `/${stat.max}` : "%"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full bg-muted rounded-full h-4 border-2 border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-full rounded-full transition-all duration-500",
                  style: {
                    width: `${Math.min(100, stat.value / (stat.max ?? 100) * 100)}%`,
                    background: stat.color
                  }
                }
              ) })
            ] }, stat.label)) })
          ]
        }
      )
    ] })
  ] }) });
}
export {
  PetsPage as default
};
