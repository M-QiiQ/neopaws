import CommonTypes "../types/common";
import ProfileTypes "../types/profile";
import Map "mo:core/Map";
import Time "mo:core/Time";

module {
  public type ProfileMap = Map.Map<CommonTypes.UserId, ProfileTypes.Profile>;

  public func getOrCreateProfile(
    profiles : ProfileMap,
    userId : CommonTypes.UserId,
    displayName : Text,
  ) : ProfileTypes.ProfilePublic {
    switch (profiles.get(userId)) {
      case (?profile) { toPublic(profile) };
      case null {
        let profile : ProfileTypes.Profile = {
          id = userId;
          var displayName;
          var neopoints = 0;
          createdAt = Time.now();
        };
        profiles.add(userId, profile);
        toPublic(profile);
      };
    };
  };

  public func getProfile(
    profiles : ProfileMap,
    userId : CommonTypes.UserId,
  ) : ?ProfileTypes.ProfilePublic {
    switch (profiles.get(userId)) {
      case null { null };
      case (?profile) { ?toPublic(profile) };
    };
  };

  public func addNeopoints(
    profiles : ProfileMap,
    userId : CommonTypes.UserId,
    amount : Nat,
  ) : () {
    switch (profiles.get(userId)) {
      case null {};
      case (?profile) { profile.neopoints += amount };
    };
  };

  public func toPublic(profile : ProfileTypes.Profile) : ProfileTypes.ProfilePublic {
    {
      id = profile.id;
      displayName = profile.displayName;
      neopoints = profile.neopoints;
      createdAt = profile.createdAt;
    };
  };
};
