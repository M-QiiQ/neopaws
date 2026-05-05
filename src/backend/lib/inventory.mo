import CommonTypes "../types/common";
import InventoryTypes "../types/inventory";
import Map "mo:core/Map";
import List "mo:core/List";

module {
  public type InventoryMap = Map.Map<CommonTypes.UserId, List.List<InventoryTypes.Item>>;

  public func getInventory(
    inventories : InventoryMap,
    owner : CommonTypes.UserId,
  ) : [InventoryTypes.ItemPublic] {
    switch (inventories.get(owner)) {
      case null { [] };
      case (?items) {
        // Only return items with quantity > 0
        items.values().filter(func(item) { item.quantity > 0 })
          .map<InventoryTypes.Item, InventoryTypes.ItemPublic>(func(item) { toPublic(item) })
          .toArray();
      };
    };
  };

  public func awardItem(
    inventories : InventoryMap,
    owner : CommonTypes.UserId,
    itemId : CommonTypes.ItemId,
    name : Text,
    itemType : InventoryTypes.ItemType,
    rarity : InventoryTypes.ItemRarity,
    effect : InventoryTypes.ItemEffect,
  ) : () {
    let userItems = switch (inventories.get(owner)) {
      case (?items) { items };
      case null {
        let fresh = List.empty<InventoryTypes.Item>();
        inventories.add(owner, fresh);
        fresh;
      };
    };
    // If item already exists, increment quantity
    let existing = userItems.find(func(i) { i.id == itemId });
    switch (existing) {
      case (?item) { item.quantity += 1 };
      case null {
        userItems.add({
          id = itemId;
          name;
          itemType;
          rarity;
          effect;
          var quantity = 1;
        });
      };
    };
  };

  public func useItem(
    inventories : InventoryMap,
    owner : CommonTypes.UserId,
    itemId : CommonTypes.ItemId,
  ) : ?InventoryTypes.ItemEffect {
    switch (inventories.get(owner)) {
      case null { null };
      case (?items) {
        let found = items.find(func(i) { i.id == itemId and i.quantity > 0 });
        switch (found) {
          case null { null };
          case (?item) {
            item.quantity -= 1;
            ?item.effect;
          };
        };
      };
    };
  };

  public func toPublic(item : InventoryTypes.Item) : InventoryTypes.ItemPublic {
    {
      id = item.id;
      name = item.name;
      itemType = item.itemType;
      rarity = item.rarity;
      effect = item.effect;
      quantity = item.quantity;
    };
  };
};
