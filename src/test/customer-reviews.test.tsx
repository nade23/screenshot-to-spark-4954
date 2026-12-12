import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CustomerReviews } from "@/components/CustomerReviews";

function mount(reducedMotion = false) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({
      matches: reducedMotion,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );
  return render(<CustomerReviews />);
}

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("Customer review rotation", () => {
  it("shows each owner-supplied review quoted verbatim, one at a time", () => {
    mount();
    expect(
      screen.getByText(
        /Purete Face Cream is a glow-up in a jar\. My skin tone evened out and feels baby-soft!/,
      ),
    ).toBeInTheDocument();
    expect(screen.getByText("Marie T. · Houston")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Show review from Sasha B." }));
    expect(
      screen.getByText(
        /I’ve never used anything this lightweight yet effective\. No breakouts, just glow\./,
      ),
    ).toBeInTheDocument();
    expect(screen.getByText("Sasha B. · Phoenix")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Show review from Alina M." }));
    expect(
      screen.getByText(/Within a week, I saw results\. Smooth, clear, even-toned — I’m impressed!/),
    ).toBeInTheDocument();
    expect(screen.getByText("Alina M. · Atlanta")).toBeInTheDocument();
  });

  it("advances automatically and stops when paused", () => {
    vi.useFakeTimers();
    mount();
    act(() => vi.advanceTimersByTime(6000));
    expect(screen.getByRole("button", { name: "Show review from Sasha B." })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    fireEvent.click(screen.getByRole("button", { name: "Pause reviews" }));
    act(() => vi.advanceTimersByTime(12000));
    expect(screen.getByRole("button", { name: "Show review from Sasha B." })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("dot selection stops rotation until the visitor plays it again", () => {
    vi.useFakeTimers();
    mount();
    const dot = screen.getByRole("button", { name: "Show review from Alina M." });
    fireEvent.click(dot);
    act(() => vi.advanceTimersByTime(12000));
    expect(dot).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Play reviews" }));
    act(() => vi.advanceTimersByTime(6000));
    expect(screen.getByRole("button", { name: "Show review from Marie T." })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("does not automatically rotate with reduced motion", () => {
    vi.useFakeTimers();
    mount(true);
    act(() => vi.advanceTimersByTime(18000));
    expect(screen.getByRole("button", { name: "Show review from Marie T." })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("button", { name: "Play reviews" })).toBeInTheDocument();
  });

  it("shows no portrait beside a named review and labels the photo band as illustrative", () => {
    const { container } = mount();
    expect(container.querySelector("figure img")).toBeNull();
    const band = screen.getByLabelText("Illustrative photography");
    expect(band).toBeInTheDocument();
    expect(band.querySelectorAll("img")).toHaveLength(3);
  });
});
