import CommonTypes "common";

module {
  public type PetSpecies = {
    #Lupe;
    #Kacheek;
    #Shoyru;
    #Poogle;
    #Uni;
  };

  public type PetColor = {
    #Red;
    #Blue;
    #Green;
    #Yellow;
    #Purple;
    #Pink;
  };

  public type PetStats = {
    var level : Nat;
    var health : Nat;
    var hunger : Nat;
    var happiness : Nat;
  };

  public type PetAccessory = {
    #Hat;
    #Glasses;
    #Collar;
    #Bow;
    #Cape;
    #None;
  };

  public type Pet = {
    owner : CommonTypes.UserId;
    var name : Text;
    species : PetSpecies;
    var color : PetColor;
    var accessory : PetAccessory;
    stats : PetStats;
    createdAt : CommonTypes.Timestamp;
  };

  // Shared (immutable) type for API boundary
  public type PetStatsPublic = {
    level : Nat;
    health : Nat;
    hunger : Nat;
    happiness : Nat;
  };

  public type PetPublic = {
    owner : CommonTypes.UserId;
    name : Text;
    species : PetSpecies;
    color : PetColor;
    accessory : PetAccessory;
    stats : PetStatsPublic;
    createdAt : CommonTypes.Timestamp;
  };

  public type CustomizeRequest = {
    name : ?Text;
    color : ?PetColor;
    accessory : ?PetAccessory;
  };
};
