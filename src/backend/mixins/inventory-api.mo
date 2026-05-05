import CommonTypes "../types/common";
import InventoryTypes "../types/inventory";
import InventoryLib "../lib/inventory";
import PetLib "../lib/pet";

mixin (
  inventories : InventoryLib.InventoryMap,
  pets : PetLib.PetMap,
) {
  public shared query ({ caller }) func getInventory() : async [InventoryTypes.ItemPublic] {
    InventoryLib.getInventory(inventories, caller);
  };

  public shared ({ caller }) func useItem(itemId : CommonTypes.ItemId) : async Bool {
    switch (InventoryLib.useItem(inventories, caller, itemId)) {
      case null { false };
      case (?effect) {
        let statDelta = switch (effect) {
          case (#FeedPet(n))   { { hunger = n.toInt(); health = 0; happiness = 0 } };
          case (#HealPet(n))   { { hunger = 0; health = n.toInt(); happiness = 0 } };
          case (#HappyPet(n))  { { hunger = 0; health = 0; happiness = n.toInt() } };
          case (#LevelUpPet)   { { hunger = 0; health = 0; happiness = 0 } };
          case (#None)         { { hunger = 0; health = 0; happiness = 0 } };
        };
        PetLib.applyStatEffect(pets, caller, statDelta);
        // Handle LevelUpPet separately
        switch (effect) {
          case (#LevelUpPet) {
            switch (pets.get(caller)) {
              case (?pet) { pet.stats.level += 1 };
              case null {};
            };
          };
          case (_) {};
        };
        true;
      };
    };
  };
};
