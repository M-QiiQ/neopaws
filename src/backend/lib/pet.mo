import CommonTypes "../types/common";
import PetTypes "../types/pet";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Nat "mo:core/Nat";

module {
  public type PetMap = Map.Map<CommonTypes.UserId, PetTypes.Pet>;

  public func adoptPet(
    pets : PetMap,
    owner : CommonTypes.UserId,
    name : Text,
    species : PetTypes.PetSpecies,
    color : PetTypes.PetColor,
  ) : Bool {
    switch (pets.get(owner)) {
      case (?_) { return false };
      case null {};
    };
    let pet : PetTypes.Pet = {
      owner;
      var name;
      species;
      var color;
      var accessory = #None;
      stats = {
        var level = 1;
        var health = 100;
        var hunger = 50;
        var happiness = 80;
      };
      createdAt = Time.now();
    };
    pets.add(owner, pet);
    true;
  };

  public func getActivePet(
    pets : PetMap,
    owner : CommonTypes.UserId,
  ) : ?PetTypes.PetPublic {
    switch (pets.get(owner)) {
      case (?pet) { ?toPublic(pet) };
      case null { null };
    };
  };

  public func customizePet(
    pets : PetMap,
    owner : CommonTypes.UserId,
    req : PetTypes.CustomizeRequest,
  ) : Bool {
    switch (pets.get(owner)) {
      case null { false };
      case (?pet) {
        switch (req.name) {
          case (?n) { pet.name := n };
          case null {};
        };
        switch (req.color) {
          case (?c) { pet.color := c };
          case null {};
        };
        switch (req.accessory) {
          case (?a) { pet.accessory := a };
          case null {};
        };
        true;
      };
    };
  };

  public func applyStatEffect(
    pets : PetMap,
    owner : CommonTypes.UserId,
    effect : { hunger : Int; health : Int; happiness : Int },
  ) : () {
    switch (pets.get(owner)) {
      case null {};
      case (?pet) {
        let newHunger : Int = pet.stats.hunger.toInt() + effect.hunger;
        let newHealth : Int = pet.stats.health.toInt() + effect.health;
        let newHappiness : Int = pet.stats.happiness.toInt() + effect.happiness;
        pet.stats.hunger := if (newHunger < 0) 0 else if (newHunger > 100) 100 else newHunger.toNat();
        pet.stats.health := if (newHealth < 0) 0 else if (newHealth > 100) 100 else newHealth.toNat();
        pet.stats.happiness := if (newHappiness < 0) 0 else if (newHappiness > 100) 100 else newHappiness.toNat();
      };
    };
  };

  public func toPublic(pet : PetTypes.Pet) : PetTypes.PetPublic {
    {
      owner = pet.owner;
      name = pet.name;
      species = pet.species;
      color = pet.color;
      accessory = pet.accessory;
      stats = {
        level = pet.stats.level;
        health = pet.stats.health;
        hunger = pet.stats.hunger;
        happiness = pet.stats.happiness;
      };
      createdAt = pet.createdAt;
    };
  };
};
