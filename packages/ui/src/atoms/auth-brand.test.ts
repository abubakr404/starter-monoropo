import { describe, expect, it } from "vitest";
import { figmaComponentNodes } from "../theme/figma-bridge";
import { navLinkVariants } from "./nav-link";
import { socialIconVariants } from "./social-icon";
import { logoWordmarkVariants } from "./logo-wordmark";

describe("auth + brand foundations", () => {
  it("registers brand and auth figma nodes", () => {
    expect(figmaComponentNodes.LogoWordmarkEN).toBe("69:59");
    expect(figmaComponentNodes.LogoWordmarkAR).toBe("69:78");
    expect(figmaComponentNodes.LogoAppIcon).toBe("69:89");
    expect(figmaComponentNodes.NavLink).toBe("47:481");
    expect(figmaComponentNodes.SocialIcon).toBe("87:295");
    expect(figmaComponentNodes.AuthDialog).toBe("86:68");
    expect(figmaComponentNodes.AuthIconBadge).toBe("86:30");
    expect(figmaComponentNodes.AuthBrandPanel).toBe("106:746");
    expect(figmaComponentNodes.WebFooter).toBe("52:119");
    expect(figmaComponentNodes.FooterColumn).toBe("49:6");
    expect(figmaComponentNodes.FooterCTA).toBe("85:47");
    expect(figmaComponentNodes.FooterLegalBar).toBe("85:53");
    expect(figmaComponentNodes.LoginContent).toBe("86:235");
    expect(figmaComponentNodes.LoginWebContent).toBe("86:332");
    expect(figmaComponentNodes.Login).toBe("86:601");
    expect(figmaComponentNodes.LoginWeb).toBe("86:808");
    expect(figmaComponentNodes.OnboardingContent).toBe("47:147");
    expect(figmaComponentNodes.OnboardingStepper).toBe("47:122");
    expect(figmaComponentNodes.Onboarding).toBe("47:244");
  });

  it("exposes NavLink active styles", () => {
    expect(navLinkVariants({ active: true })).toContain("underline");
    expect(navLinkVariants({ active: false })).toContain("text-text-secondary");
  });

  it("exposes SocialIcon light/dark tones", () => {
    expect(socialIconVariants({ tone: "light" })).toContain("border-border");
    expect(socialIconVariants({ tone: "dark" })).toContain("text-white");
  });

  it("exposes LogoWordmark tones", () => {
    expect(logoWordmarkVariants({ tone: "onDark" })).toContain("text-white");
    expect(logoWordmarkVariants({ tone: "onLight" })).toContain("text-foreground");
  });
});
