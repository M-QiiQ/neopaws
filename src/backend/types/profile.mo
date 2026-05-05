import CommonTypes "common";

module {
  public type Profile = {
    id : CommonTypes.UserId;
    var displayName : Text;
    var neopoints : Nat;
    createdAt : CommonTypes.Timestamp;
  };

  // Shared type for API boundary
  public type ProfilePublic = {
    id : CommonTypes.UserId;
    displayName : Text;
    neopoints : Nat;
    createdAt : CommonTypes.Timestamp;
  };
};
