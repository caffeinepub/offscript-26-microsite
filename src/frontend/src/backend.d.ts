import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface CustomDomainSetupGuide {
    backendSteps: string;
    icRootSteps: {
        description: string;
        certificationSetup: string;
        tlsSetup: string;
        domainVerification: string;
    };
    additionalServices: Array<string>;
    daplaSupport: string;
    securityNotice: {
        description: string;
        items: Array<string>;
    };
    cloudflareSteps: {
        description: string;
        dnsRecords: Array<string>;
        checklist: Array<string>;
    };
    frontendSteps: {
        description: string;
        checklist: Array<string>;
        fieldRequirement: string;
        fieldType: string;
    };
}
export interface backendInterface {
    getCustomDomainSetupGuide(): Promise<CustomDomainSetupGuide>;
}
