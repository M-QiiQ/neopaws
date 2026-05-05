import { PetAccessory, PetColor, PetSpecies } from "@/backend";
import { Layout } from "@/components/Layout";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { PetSprite } from "@/components/PetSprite";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useActivePet, useAdoptPet, useCustomizePet } from "@/hooks/useBackend";
import { Pencil } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const ALL_SPECIES = Object.values(PetSpecies);
const ALL_COLORS = Object.values(PetColor);
const ALL_ACCESSORIES = Object.values(PetAccessory);

const colorDot: Record<PetColor, string> = {
  [PetColor.Red]: "oklch(0.6 0.26 28)",
  [PetColor.Blue]: "oklch(0.55 0.24 240)",
  [PetColor.Green]: "oklch(0.58 0.22 145)",
  [PetColor.Yellow]: "oklch(0.82 0.22 95)",
  [PetColor.Purple]: "oklch(0.52 0.28 290)",
  [PetColor.Pink]: "oklch(0.68 0.26 355)",
};

export default function PetsPage() {
  const { data: pet, isLoading } = useActivePet();
  const adoptMutation = useAdoptPet();
  const customizeMutation = useCustomizePet();

  const [petName, setPetName] = useState("");
  const [selectedSpecies, setSelectedSpecies] = useState<PetSpecies>(
    PetSpecies.Kacheek,
  );
  const [selectedColor, setSelectedColor] = useState<PetColor>(PetColor.Blue);
  const [selectedAccessory, setSelectedAccessory] = useState<PetAccessory>(
    PetAccessory.None,
  );
  const [isEditing, setIsEditing] = useState(false);

  async function handleAdopt() {
    if (!petName.trim()) {
      toast.error("Give your pet a name first!");
      return;
    }
    const ok = await adoptMutation.mutateAsync({
      name: petName.trim(),
      species: selectedSpecies,
      color: selectedColor,
    });
    if (ok) toast.success(`${petName} has been adopted! 🎉`);
    else toast.error("Could not adopt pet. You may already have one!");
  }

  async function handleCustomize() {
    const ok = await customizeMutation.mutateAsync({
      color: selectedColor,
      accessory: selectedAccessory,
      name: petName.trim() || undefined,
    });
    if (ok) {
      toast.success("Pet customized! 🎨");
      setIsEditing(false);
    } else toast.error("Customization failed.");
  }

  if (isLoading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-64">
          <LoadingSpinner size="lg" text="Loading your pet..." />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto" data-ocid="pets.page">
        <h1 className="font-display font-black text-3xl mb-6 flex items-center gap-2">
          <span>🐾</span>
          {pet ? "My Pet" : "Adopt a Pet"}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Preview panel */}
          <div
            className="bubble-card border-4 flex flex-col items-center gap-6"
            style={{ borderColor: "oklch(0.55 0.33 334 / 0.35)" }}
            data-ocid="pets.preview_card"
          >
            <h2 className="font-display font-black text-xl self-start">
              {pet && !isEditing ? "🎨 Your Pet" : "👁️ Preview"}
            </h2>

            <PetSprite
              species={pet && !isEditing ? pet.species : selectedSpecies}
              color={pet && !isEditing ? pet.color : selectedColor}
              accessory={pet && !isEditing ? pet.accessory : selectedAccessory}
              size="xl"
              animated
            />

            <div className="text-center">
              <h3 className="font-display font-black text-2xl">
                {pet && !isEditing ? pet.name : petName || "?"}
              </h3>
              {pet && !isEditing && (
                <div className="flex items-center justify-center gap-2 mt-2 flex-wrap">
                  <Badge
                    variant="outline"
                    className="rounded-full border-2 font-bold"
                  >
                    {pet.species}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="rounded-full border-2 font-bold"
                  >
                    {pet.color}
                  </Badge>
                  {pet.accessory !== PetAccessory.None && (
                    <Badge
                      variant="outline"
                      className="rounded-full border-2 font-bold"
                    >
                      {pet.accessory}
                    </Badge>
                  )}
                </div>
              )}
            </div>

            {pet && !isEditing && (
              <Button
                className="bubble-button w-full"
                style={{
                  background: "oklch(var(--primary))",
                  color: "white",
                  borderColor: "oklch(0.4 0.3 240)",
                }}
                onClick={() => {
                  setSelectedColor(pet.color);
                  setSelectedAccessory(pet.accessory);
                  setPetName(pet.name);
                  setIsEditing(true);
                }}
                data-ocid="pets.edit_button"
              >
                <Pencil className="w-4 h-4 mr-2" /> Customize Pet
              </Button>
            )}
          </div>

          {/* Form panel */}
          {(!pet || isEditing) && (
            <div
              className="bubble-card border-4"
              style={{ borderColor: "oklch(0.5 0.27 240 / 0.3)" }}
              data-ocid="pets.form_card"
            >
              <h2 className="font-display font-black text-xl mb-5">
                {pet ? "🎨 Customize" : "🐾 Adopt Your Pet"}
              </h2>
              <div className="space-y-5">
                <div className="space-y-2">
                  <Label className="font-display font-bold">Pet Name</Label>
                  <Input
                    value={petName}
                    onChange={(e) => setPetName(e.target.value)}
                    placeholder={pet ? pet.name : "Give your pet a name..."}
                    maxLength={24}
                    className="rounded-2xl border-2 font-body"
                    data-ocid="pets.name_input"
                  />
                </div>

                {!pet && (
                  <div className="space-y-2">
                    <Label className="font-display font-bold">Species</Label>
                    <div className="grid grid-cols-3 gap-2">
                      {ALL_SPECIES.map((sp) => (
                        <button
                          key={sp}
                          type="button"
                          onClick={() => setSelectedSpecies(sp)}
                          className={`rounded-2xl p-2 border-2 font-display font-bold text-xs transition-smooth hover:scale-105 ${
                            selectedSpecies === sp
                              ? "border-primary bg-primary/15"
                              : "border-border bg-muted/40 hover:border-primary/40"
                          }`}
                          data-ocid={`pets.species_${sp.toLowerCase()}`}
                        >
                          <PetSprite
                            species={sp}
                            color={selectedColor}
                            size="sm"
                            className="mx-auto mb-1"
                          />
                          {sp}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label className="font-display font-bold">Color</Label>
                  <div className="flex flex-wrap gap-2">
                    {ALL_COLORS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setSelectedColor(c)}
                        className={`w-9 h-9 rounded-full border-4 transition-smooth hover:scale-110 ${
                          selectedColor === c
                            ? "border-foreground scale-110"
                            : "border-border"
                        }`}
                        style={{ background: colorDot[c] }}
                        title={c}
                        data-ocid={`pets.color_${c.toLowerCase()}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="font-display font-bold">Accessory</Label>
                  <div className="flex flex-wrap gap-2">
                    {ALL_ACCESSORIES.map((acc) => (
                      <button
                        key={acc}
                        type="button"
                        onClick={() => setSelectedAccessory(acc)}
                        className={`px-3 py-1.5 rounded-full border-2 font-display font-bold text-xs transition-smooth hover:scale-105 ${
                          selectedAccessory === acc
                            ? "border-primary bg-primary/15"
                            : "border-border bg-muted/40"
                        }`}
                        data-ocid={`pets.accessory_${acc.toLowerCase()}`}
                      >
                        {acc === PetAccessory.None ? "None" : acc}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  {pet && isEditing && (
                    <Button
                      variant="outline"
                      className="rounded-full border-2 font-bold flex-1"
                      onClick={() => setIsEditing(false)}
                      data-ocid="pets.cancel_button"
                    >
                      Cancel
                    </Button>
                  )}
                  <Button
                    className="bubble-button flex-1"
                    style={{
                      background: "oklch(var(--primary))",
                      color: "white",
                      borderColor: "oklch(0.4 0.3 240)",
                    }}
                    onClick={pet ? handleCustomize : handleAdopt}
                    disabled={
                      adoptMutation.isPending || customizeMutation.isPending
                    }
                    data-ocid={
                      pet ? "pets.save_button" : "pets.adopt_submit_button"
                    }
                  >
                    {adoptMutation.isPending || customizeMutation.isPending ? (
                      <span className="animate-spin">🐾</span>
                    ) : pet ? (
                      "Save Changes"
                    ) : (
                      "Adopt Pet 🐾"
                    )}
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Pet stats card (if has pet and not editing) */}
          {pet && !isEditing && (
            <div
              className="bubble-card border-4"
              style={{ borderColor: "oklch(0.65 0.24 131 / 0.3)" }}
              data-ocid="pets.stats_card"
            >
              <h2 className="font-display font-black text-xl mb-4">
                📊 Pet Stats
              </h2>
              <div className="space-y-4">
                {[
                  {
                    label: "❤️ Health",
                    value: Number(pet.stats.health),
                    color: "oklch(0.6 0.26 28)",
                  },
                  {
                    label: "★ Happiness",
                    value: Number(pet.stats.happiness),
                    color: "oklch(0.75 0.22 70)",
                  },
                  {
                    label: "🍞 Hunger",
                    value: 100 - Number(pet.stats.hunger),
                    color: "oklch(0.65 0.24 131)",
                  },
                  {
                    label: "⭐ Level",
                    value: Number(pet.stats.level),
                    color: "oklch(0.5 0.27 240)",
                    max: 50,
                  },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="flex justify-between font-display font-bold text-sm mb-1">
                      <span>{stat.label}</span>
                      <span>
                        {stat.value}
                        {stat.max ? `/${stat.max}` : "%"}
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-4 border-2 border-border overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.min(100, (stat.value / (stat.max ?? 100)) * 100)}%`,
                          background: stat.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
