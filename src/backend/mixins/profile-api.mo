import CommonTypes "../types/common";
import ProfileTypes "../types/profile";
import ProfileLib "../lib/profile";

mixin (profiles : ProfileLib.ProfileMap) {
  public shared ({ caller }) func getOrCreateProfile(displayName : Text) : async ProfileTypes.ProfilePublic {
    ProfileLib.getOrCreateProfile(profiles, caller, displayName);
  };

  public shared query ({ caller }) func getProfile() : async ?ProfileTypes.ProfilePublic {
    ProfileLib.getProfile(profiles, caller);
  };

  public shared query ({ caller }) func getProfileById(userId : CommonTypes.UserId) : async ?ProfileTypes.ProfilePublic {
    ProfileLib.getProfile(profiles, userId);
  };
};
