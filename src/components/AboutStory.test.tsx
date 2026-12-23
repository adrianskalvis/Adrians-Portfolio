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

const openStory = async (card: RegExp, name: string) => {
  fireEvent.click(screen.getByRole("button", { name: card }));
  return screen.findByRole("dialog", { name });
};

describe("AboutStory", () => {
  beforeEach(() => localStorage.clear());

  it("shows the four stories as cards, with the stage in place of the die", () => {
    renderAbout();
    expect(document.querySelectorAll(".story-card")).toHaveLength(4);
    expect(lifeStories.map((story) => story.id)).toEqual(["cyprus", "solar", "club", "stage"]);
  });

  it("opens a story from its card and closes it again", async () => {
    renderAbout();
    const dialog = await openStory(/quite a few cats/i, "Cyprus");
    expect(within(dialog).getByRole("heading", { name: /working in a lab in Cyprus/i })).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole("button", { name: /close story/i }));

    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it.each([
    ["lv", "Kipra", /laboratorijā Kiprā/],
    ["ru", "Кипр", /лаборатории на Кипре/],
  ])("tells the stories in %s", async (lang, name, title) => {
    localStorage.setItem("portfolio-language", lang);
    renderAbout();
    const dialog = await openStory(new RegExp(name), name);
    expect(within(dialog).getByRole("heading", { name: title })).toBeInTheDocument();
  });

  it("closes only the photo when Escape is pressed over an opened print", async () => {
    renderAbout();
    const sheet = await openStory(/quite a few cats/i, "Cyprus");
    fireEvent.click(sheet.querySelector(".collage__print")!);
    await waitFor(() => expect(document.querySelectorAll("dialog")).toHaveLength(2));

    fireEvent(document.querySelector("dialog.image-viewer")!, new Event("cancel", { cancelable: true }));

    await waitFor(() => expect(document.querySelectorAll("dialog")).toHaveLength(1));
    expect(sheet).toBeInTheDocument();
  });

  it("releases the page scroll when Back closes a story with a photo open over it", async () => {
    renderAbout();
    const sheet = await openStory(/quite a few cats/i, "Cyprus");
    fireEvent.click(sheet.querySelector(".collage__print")!);
    await waitFor(() => expect(document.querySelectorAll("dialog")).toHaveLength(2));
    expect(document.documentElement.style.overflow).toBe("hidden");

    act(() => window.history.back());

    await waitFor(() => expect(document.querySelectorAll("dialog")).toHaveLength(0));
    expect(document.documentElement.style.overflow).toBe("");
  });

  it("offers every solar car film newest first and changes the text with the year", async () => {
    renderAbout();
    const dialog = await openStory(/nothing but light/i, "Solar cars");
    const years = within(dialog)
      .getAllByRole("button", { pressed: undefined })
      .filter((button) => button.classList.contains("film-year"));
    expect(years.map((button) => button.textContent)).toEqual(["2026", "2025", "2024"]);
    expect(within(dialog).getByText(/finished the shape by hand with a knife/)).toBeInTheDocument();

    fireEvent.click(years[1]);

    expect(within(dialog).getByText(/a lot like a banana/)).toBeInTheDocument();
    // Nothing is requested from YouTube until a film is started.
    expect(dialog.querySelector("iframe")).toBeNull();
    fireEvent.click(within(dialog.querySelector<HTMLElement>(".life-page--films")!).getByRole("button", { name: /play the film/i }));
    expect(dialog.querySelector("iframe")?.getAttribute("src")).toContain("youtube-nocookie.com/embed/LNlfpTIBhVo");
  });
});
