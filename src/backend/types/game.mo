import CommonTypes "common";

module {
  public type GameRecord = {
    gameId : CommonTypes.GameId;
    var timesPlayed : Nat;
  };

  public type GameResult = {
    gameId : CommonTypes.GameId;
    score : Nat;
    neopointsEarned : Nat;
  };

  public type GamePublic = {
    gameId : CommonTypes.GameId;
    timesPlayed : Nat;
  };
};
