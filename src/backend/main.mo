import Map "mo:core/Map";
import List "mo:core/List";
import PetTypes "types/pet";
import InventoryTypes "types/inventory";
import GameTypes "types/game";
import ProfileTypes "types/profile";
import CommonTypes "types/common";
import PetLib "lib/pet";
import InventoryLib "lib/inventory";
import GameLib "lib/game";
import ProfileLib "lib/profile";
import PetApi "mixins/pet-api";
import InventoryApi "mixins/inventory-api";
import GameApi "mixins/game-api";
import ProfileApi "mixins/profile-api";

actor {
  let pets = Map.empty<CommonTypes.UserId, PetTypes.Pet>();
  let inventories = Map.empty<CommonTypes.UserId, List.List<InventoryTypes.Item>>();
  let gameStats = Map.empty<CommonTypes.GameId, GameTypes.GameRecord>();
  let profiles = Map.empty<CommonTypes.UserId, ProfileTypes.Profile>();

  include PetApi(pets);
  include InventoryApi(inventories, pets);
  include GameApi(gameStats, inventories, profiles);
  include ProfileApi(profiles);
};
