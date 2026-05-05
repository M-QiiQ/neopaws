import CommonTypes "../types/common";
import GameTypes "../types/game";
import GameLib "../lib/game";
import InventoryLib "../lib/inventory";
import ProfileLib "../lib/profile";
import Time "mo:core/Time";
import Int "mo:core/Int";

mixin (
  gameStats : GameLib.GameStatsMap,
  inventories : InventoryLib.InventoryMap,
  profiles : ProfileLib.ProfileMap,
) {
  public shared ({ caller }) func completeGame(
    gameId : CommonTypes.GameId,
    score : Nat,
  ) : async GameTypes.GameResult {
    // Record the play
    GameLib.recordGamePlay(gameStats, gameId);

    // Award neopoints: 10 + (score % 41) gives range 10-50
    let neopointsEarned = 10 + (score % 41);
    ProfileLib.addNeopoints(profiles, caller, neopointsEarned);

    // Award a random item based on current time + score as seed
    let seed = (Int.abs(Time.now()) + score) % 1000;
    let (itemId, itemName, itemType, itemRarity) = GameLib.randomItemReward(seed, gameId);
    // Determine effect from item type
    let effect : { #FeedPet : Nat; #HealPet : Nat; #HappyPet : Nat; #LevelUpPet; #None } = switch (itemType) {
      case (#Food)    { #FeedPet(20) };
      case (#Potion)  { #HealPet(30) };
      case (#Toy)     { #HappyPet(15) };
      case (#Wearable){ #None };
      case (#Trophy)  { #LevelUpPet };
    };
    InventoryLib.awardItem(inventories, caller, itemId, itemName, itemType, itemRarity, effect);

    { gameId; score; neopointsEarned };
  };

  public shared query func listGameStats() : async [GameTypes.GamePublic] {
    GameLib.listAllGameStats(gameStats);
  };
};
