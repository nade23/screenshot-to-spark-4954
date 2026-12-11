import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ProductHighlights } from "@/components/ProductHighlights";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children }: { children: React.ReactNode }) => <a>{children}</a>,
}));

function mount(reducedMotion = false) {
  vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: reducedMotion, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
  return render(<ProductHighlights />);
}

afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); });

describe("Product highlight rotation", () => {
  it("advances automatically and stops when paused", () => {
    vi.useFakeTimers();
    mount();
    act(() => vi.advanceTimersByTime(6000));
    expect(screen.getByRole("button", { name: "Show Night Repair Facial Oil" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Pause highlights" }));
    act(() => vi.advanceTimersByTime(12000));
    expect(screen.getByRole("button", { name: "Show Night Repair Facial Oil" })).toHaveAttribute("aria-pressed", "true");
  });

  it("dot selection stops rotation until the visitor plays it again", () => {
    vi.useFakeTimers();
    mount();
    const dot = screen.getByRole("button", { name: "Show Strong Dark Knuckle Serum" });
    fireEvent.click(dot);
    act(() => vi.advanceTimersByTime(12000));
    expect(dot).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Play highlights" }));
    act(() => vi.advanceTimersByTime(6000));
    expect(screen.getByRole("button", { name: "Show Extra Exfoliating Peeling Oil" })).toHaveAttribute("aria-pressed", "true");
  });

  it("does not automatically rotate with reduced motion", () => {
    vi.useFakeTimers();
    mount(true);
    act(() => vi.advanceTimersByTime(18000));
    expect(screen.getByRole("button", { name: "Show Extra Exfoliating Peeling Oil" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Play highlights" })).toBeInTheDocument();
  });
});