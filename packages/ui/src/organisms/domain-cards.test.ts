import { describe, expect, it } from "vitest";
import { figmaComponentNodes } from "../theme/figma-bridge";
import { ratingsSummaryDemoDistribution } from "./ratings-summary";
import { listingCardDemo } from "./listing-card";
import { bookingCardDemo } from "./booking-card";
import { reviewCardDemo } from "./review-card";
import { promoCardDemo } from "./promo-card";
import { hostCardDemo } from "./host-card";
import { walletCardDemo } from "./wallet-card";
import { toEasternDigits } from "../lib/locale-digits";

describe("domain cards batch", () => {
  it("registers domain card figma nodes", () => {
    expect(figmaComponentNodes.RatingsSummary).toBe("54:309");
    expect(figmaComponentNodes.ListingCard).toBe("80:49");
    expect(figmaComponentNodes.BookingCard).toBe("46:6");
    expect(figmaComponentNodes.ReviewCard).toBe("80:149");
    expect(figmaComponentNodes.PromoCard).toBe("80:177");
    expect(figmaComponentNodes.HostCard).toBe("80:211");
    expect(figmaComponentNodes.WalletCard).toBe("80:225");
  });

  it("ships demo data for all seven domain cards", () => {
    expect(ratingsSummaryDemoDistribution).toHaveLength(5);
    expect(listingCardDemo.title).toBeTruthy();
    expect(bookingCardDemo.bookingId).toBe("#BK-2048");
    expect(reviewCardDemo.author).toBe("Layla Mansoor");
    expect(reviewCardDemo.initials).toBe("LM");
    expect(promoCardDemo.titleAr).toBe("عرض نهاية العام على الباقات");
    expect(hostCardDemo.initials).toBe("AK");
    expect(hostCardDemo.name).toBe("Omar Khalid");
    expect(walletCardDemo.balance).toBe("$2,450.00");
    expect(walletCardDemo.mask).toBe("•••• 4821");
  });

  it("maps western digits to eastern arabic", () => {
    expect(toEasternDigits("4.8")).toBe("٤.٨");
    expect(toEasternDigits(128)).toBe("١٢٨");
  });
});
