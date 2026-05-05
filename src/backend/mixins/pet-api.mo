import PetTypes "../types/pet";
import PetLib "../lib/pet";

mixin (pets : PetLib.PetMap) {
  public shared ({ caller }) func adoptPet(
    name : Text,
    species : PetTypes.PetSpecies,
    color : PetTypes.PetColor,
  ) : async Bool {
    PetLib.adoptPet(pets, caller, name, species, color);
  };

  public shared query ({ caller }) func getActivePet() : async ?PetTypes.PetPublic {
    PetLib.getActivePet(pets, caller);
  };

  public shared ({ caller }) func customizePet(req : PetTypes.CustomizeRequest) : async Bool {
    PetLib.customizePet(pets, caller, req);
  };
};
