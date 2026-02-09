

actor {
  public type CustomDomainSetupGuide = {
    frontendSteps : {
      description : Text;
      fieldRequirement : Text;
      fieldType : Text;
      checklist : [Text];
    };
    backendSteps : Text;
    daplaSupport : Text;
    cloudflareSteps : {
      description : Text;
      dnsRecords : [Text];
      checklist : [Text];
    };
    icRootSteps : {
      description : Text;
      domainVerification : Text;
      tlsSetup : Text;
      certificationSetup : Text;
    };
    securityNotice : {
      description : Text;
      items : [Text];
    };
    additionalServices : [Text];
  };

  public query ({ caller }) func getCustomDomainSetupGuide() : async CustomDomainSetupGuide {
    let frontendSteps = {
      description = "Configure custom domain on frontend";
      fieldRequirement = "User must provide the domain/subdomain they control";
      fieldType = "Text";
      checklist = [
        "User enters the desired domain name during claim setup",
        "System verifies domain format",
        "Validation ensures uniqueness",
      ];
    };

    let backendSteps = "Backend does not require changes for domain setup.";

    let daplaSupport = "The DAPLA team will assist users via feature flags or in the UI with custom domain configuration, providing setup links and status checks.";

    let cloudflareSteps = {
      description = "Detailed DNS record configuration";
      dnsRecords = [
        "A records for root and www pointing to ICP gateway",
        "Four A records for specific Cloudflare IPs",
      ];
      checklist = [
        "Add TXT records for domain verification:",
        "- ca-dap.platform-automatix.com",
        "- dapla-ic-platform-automatix",
      ];
    };

    let icRootSteps = {
      description = "Steps for verification and secure connection";
      domainVerification = "Verify ownership using TXT records";
      tlsSetup = "Setup domain with edge certificate on ICP gateway";
      certificationSetup = "ICP root canister completes validation and triggers certification";
    };

    let securityNotice = {
      description = "Important security and operational notes";
      items = [
        "Token gating mechanism ensures only authorized domain access",
        "All claims associated with user's account are gated",
        "Continuous monitoring and support provided for custom domains",
      ];
    };

    let additionalServices = [
      "Encrypted quarterly backups of all DNS records",
      "Monitoring and renewal of certificates",
    ];

    {
      frontendSteps;
      backendSteps;
      daplaSupport;
      cloudflareSteps;
      icRootSteps;
      securityNotice;
      additionalServices;
    };
  };
};

