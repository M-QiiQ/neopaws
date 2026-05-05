import CommonTypes "common";

module {
  public type ItemType = {
    #Food;
    #Toy;
    #Potion;
    #Wearable;
    #Trophy;
  };

  public type ItemRarity = {
    #Common;
    #Uncommon;
    #Rare;
    #UltraRare;
  };

  public type ItemEffect = {
    #FeedPet : Nat;       // restores hunger by amount
    #HealPet : Nat;       // restores health by amount
    #HappyPet : Nat;      // boosts happiness by amount
    #LevelUpPet;          // increases pet level
    #None;
  };

  public type Item = {
    id : CommonTypes.ItemId;
    name : Text;
    itemType : ItemType;
    rarity : ItemRarity;
    effect : ItemEffect;
    var quantity : Nat;
  };

  // Shared type for API boundary
  public type ItemPublic = {
    id : CommonTypes.ItemId;
    name : Text;
    itemType : ItemType;
    rarity : ItemRarity;
    effect : ItemEffect;
    quantity : Nat;
  };
};
