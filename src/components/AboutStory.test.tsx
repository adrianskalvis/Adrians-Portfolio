import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { LanguageProvider } from "@/contexts/LanguageContext";
import AboutStory from "./AboutStory";
import { lifeStories } from "./stories/lifeStories";

const renderAbout = () =>
  render(
    <LanguageProvider>
      <AboutStory />
    </LanguageProvider>,
  );

describe("AboutStory", () => {
  beforeEach(() => localStorage.clear());

  it("opens the same story from the word and from the photo card", async () => {
    renderAbout();

    fireEvent.click(screen.getByRole("button", { name: "Cyprus" }));
    const dialog = await screen.findByRole("dialog", { name: "Cyprus" });
    expect(within(dialog).getByRole("heading", { name: "This autumn took me to Cyprus." })).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole("button", { name: /close story/i }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());

    fireEvent.click(screen.getByRole("button", { name: /a month away/i }));
    expect(await screen.findByRole("dialog", { name: "Cyprus" })).toBeInTheDocument();
  });

  it.each(["en", "lv", "ru"])("names all four stories inside the introduction in %s", (lang) => {
    localStorage.setItem("portfolio-language", lang);
    renderAbout();

    expect(document.querySelectorAll(".about-word")).toHaveLength(lifeStories.length);
  });

  it("closes only the photo when Escape is pressed over an opened print", async () => {
    renderAbout();
    fireEvent.click(screen.getByRole("button", { name: "Cyprus" }));
    const sheet = await screen.findByRole("dialog", { name: "Cyprus" });
    fireEvent.click(sheet.querySelector(".collage__print")!);
    await waitFor(() => expect(document.querySelectorAll("dialog")).toHaveLength(2));

    fireEvent(document.querySelector("dialog.image-viewer")!, new Event("cancel", { cancelable: true }));

    await waitFor(() => expect(document.querySelectorAll("dialog")).toHaveLength(1));
    expect(sheet).toBeInTheDocument();
  });

  it("releases the page scroll when Back closes a story with a photo open over it", async () => {
    renderAbout();
    fireEvent.click(screen.getByRole("button", { name: "Cyprus" }));
    const sheet = await screen.findByRole("dialog", { name: "Cyprus" });
    fireEvent.click(sheet.querySelector(".collage__print")!);
    await waitFor(() => expect(document.querySelectorAll("dialog")).toHaveLength(2));
    expect(document.documentElement.style.overflow).toBe("hidden");

    act(() => window.history.back());

    await waitFor(() => expect(document.querySelectorAll("dialog")).toHaveLength(0));
    expect(document.documentElement.style.overflow).toBe("");
  });

  it("loads nothing from YouTube until the film is played", async () => {
    renderAbout();
    fireEvent.click(screen.getByRole("button", { name: "solar cars" }));
    const dialog = await screen.findByRole("dialog", { name: "Solar cars" });
    expect(dialog.querySelector("iframe")).toBeNull();

    fireEvent.click(within(dialog).getByRole("button", { name: /play the film/i }));

    expect(dialog.querySelector("iframe")?.getAttribute("src")).toContain("youtube-nocookie.com/embed/TDmZQNpPnM0");
  });

  it("always rolls a six on the wrong die", async () => {
    renderAbout();
    fireEvent.click(screen.getByRole("button", { name: /a die with its dots/i }));
    const dialog = await screen.findByRole("dialog", { name: "The wrong die" });

    fireEvent.click(within(dialog).getByRole("button", { name: /roll it/i }));

    expect(within(dialog).getByRole("button", { name: /six/i })).toBeInTheDocument();
  });
});
