import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface AnalysisData {
    anomalyRate: number;
    normalTraffic: bigint;
    anomaliesDetected: bigint;
    analyzedCount: bigint;
}
export interface backendInterface {
    getAnalysisResults(): Promise<AnalysisData>;
    getResultsByUser(user: Principal): Promise<AnalysisData>;
    storeAnalysisData(analyzedCount: bigint, normalTraffic: bigint, anomaliesDetected: bigint, anomalyRate: number): Promise<void>;
}
