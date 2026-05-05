import CommonTypes "../types/common";
import GameTypes "../types/game";
import Map "mo:core/Map";
import Iter "mo:core/Iter";

module {
  public type GameStatsMap = Map.Map<CommonTypes.GameId, GameTypes.GameRecord>;

  public func recordGamePlay(
    gameStats : GameStatsMap,
    gameId : CommonTypes.GameId,
  ) : () {
    switch (gameStats.get(gameId)) {
      case (?record) { record.timesPlayed += 1 };
      case null {
        gameStats.add(gameId, { gameId; var timesPlayed = 1 });
      };
    };
  };

  public func getGameStats(
    gameStats : GameStatsMap,
    gameId : CommonTypes.GameId,
  ) : ?GameTypes.GamePublic {
    switch (gameStats.get(gameId)) {
      case null { null };
      case (?record) { ?{ gameId = record.gameId; timesPlayed = record.timesPlayed } };
    };
  };

  public func listAllGameStats(
    gameStats : GameStatsMap,
  ) : [GameTypes.GamePublic] {
    let result = gameStats.entries().map(
      func((_, record)) { { gameId = record.gameId; timesPlayed = record.timesPlayed } }
    );
    result.toArray();
  };

  public func randomItemReward(
    seed : Nat,
    _gameId : CommonTypes.GameId,
  ) : (CommonTypes.ItemId, Text, { #Food; #Toy; #Potion; #Wearable; #Trophy }, { #Common; #Uncommon; #Rare; #UltraRare }) {
    let idx = seed % 8;
    if (idx == 0)      (1, "Negg",            #Food,     #Common)
    else if (idx == 1) (2, "Healing Potion",   #Potion,   #Common)
    else if (idx == 2) (3, "Rubber Ducky",     #Toy,      #Common)
    else if (idx == 3) (4, "Magic Hat",        #Wearable, #Uncommon)
    else if (idx == 4) (5, "Golden Trophy",    #Trophy,   #Rare)
    else if (idx == 5) (6, "Super Negg",       #Food,     #Uncommon)
    else if (idx == 6) (7, "Level-Up Potion",  #Potion,   #Rare)
    else               (8, "Cape of Valor",    #Wearable, #UltraRare);
  };
};
