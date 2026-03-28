import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

actor {
  type AnalysisData = {
    analyzedCount : Nat;
    normalTraffic : Nat;
    anomaliesDetected : Nat;
    anomalyRate : Float;
  };

  let results = Map.empty<Principal, AnalysisData>();

  public shared ({ caller }) func storeAnalysisData(analyzedCount : Nat, normalTraffic : Nat, anomaliesDetected : Nat, anomalyRate : Float) : async () {
    let data : AnalysisData = {
      analyzedCount;
      normalTraffic;
      anomaliesDetected;
      anomalyRate;
    };
    results.add(caller, data);
  };

  public query ({ caller }) func getAnalysisResults() : async AnalysisData {
    switch (results.get(caller)) {
      case (?data) { data };
      case (null) { Runtime.trap("No results found for caller") };
    };
  };

  public query func getResultsByUser(user : Principal) : async AnalysisData {
    switch (results.get(user)) {
      case (?data) { data };
      case (null) { Runtime.trap("No results found for user") };
    };
  };
};
