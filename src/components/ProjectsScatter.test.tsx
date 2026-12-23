import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "@/contexts/LanguageContext";
import ProjectsScatter from "./ProjectsScatter";

const renderProjects = () =>
  render(
    <LanguageProvider>
      <ProjectsScatter />
    </LanguageProvider>,
  );

describe("ProjectsScatter", () => {
  beforeEach(() => localStorage.clear());

  it("lists Swipegami, Mini Game, KiberDrošs and the Windows 95 Blog without the career assistant", () => {
    renderProjects();

    const section = document.getElementById("projects")!;
    expect(within(section).getAllByRole("button", { name: /watch and read/i })).toHaveLength(4);
    expect(section).toHaveTextContent("Swipegami");
    expect(section).toHaveTextContent("Mini Game");
    expect(section).toHaveTextContent("KiberDrošs");
    expect(section).toHaveTextContent("Windows 95 Blog");
    expect(section).not.toHaveTextContent(/career assistant/i);
  });

  it("titles the section Explore my work", () => {
    renderProjects();

    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Explore my work");
  });

  it("numbers the projects Swipegami, Windows 95 Blog, KiberDrošs, Mini Game", () => {
    renderProjects();

    const numeralFor = (title: string) =>
      [...document.querySelectorAll(".project-shard__name")]
        .find((name) => name.textContent?.includes(title))
        ?.querySelector(".project-shard__numeral")?.textContent;
    expect(numeralFor("Swipegami")).toBe("I");
    expect(numeralFor("Windows 95 Blog")).toBe("II");
    expect(numeralFor("KiberDrošs")).toBe("III");
    expect(numeralFor("Mini Game")).toBe("IV");
  });

  it("invites a tap on the whole frame with an expand badge", () => {
    renderProjects();

    const frame = screen.getByRole("button", { name: /Swipegami.*watch and read/i });
    expect(frame.querySelector(".expand-badge svg.lucide-maximize2")).toBeInTheDocument();
    expect(frame).toHaveTextContent("Watch and read the story");
  });

  it("shows each ad as a muted live cover over a lazy poster", () => {
    renderProjects();

    const frame = screen.getByRole("button", { name: /Swipegami.*watch and read/i });
    const poster = frame.querySelector("img")!;
    const video = frame.querySelector("video")!;
    expect(poster).toHaveAttribute("src", "/project-videos/swipegami-poster.jpg");
    expect(poster).toHaveAttribute("loading", "lazy");
    expect(video).toHaveAttribute("playsinline");
    expect(video).toHaveAttribute("loop");
    expect(video).toHaveAttribute("preload", "none");
    expect(video.muted).toBe(true);
  });

  it("keeps a link to each live project", () => {
    renderProjects();

    expect(screen.getByRole("link", { name: /view game/i })).toHaveAttribute("href", "https://adrianskalvis.github.io/minigame/");
    expect(screen.getByRole("link", { name: /visit blog/i })).toHaveAttribute("href", "https://window95.projekts.area.lv/");
    expect(screen.getByRole("link", { name: /visit site/i })).toHaveAttribute("href", "https://kiberdross.com/");
  });

  it("puts the story, its credit and the live link beside the video", async () => {
    renderProjects();

    fireEvent.click(screen.getByRole("button", { name: /Mini Game.*watch and read/i }));

    const dialog = await screen.findByRole("dialog", { name: "Mini Game" });
    expect(within(dialog).getByRole("heading", { level: 2 })).toHaveTextContent("I wanted to show students what you can do with programming");
    expect(within(dialog).getByRole("link", { name: /teacher's game/i })).toHaveAttribute("href", "https://www.proti.lv/");
    expect(within(dialog).getByRole("link", { name: /view game/i })).toHaveAttribute("href", "https://adrianskalvis.github.io/minigame/");
  });

  it("shows the newest KiberDrošs video, loaded only once it is started", async () => {
    renderProjects();
    fireEvent.click(screen.getByRole("button", { name: /KiberDrošs.*watch and read/i }));
    const dialog = await screen.findByRole("dialog", { name: "KiberDrošs" });
    expect(dialog.querySelector("iframe")).toBeNull();

    fireEvent.click(within(dialog).getByRole("button", { name: /play the film/i }));

    expect(dialog.querySelector("iframe")?.getAttribute("src")).toContain("youtube-nocookie.com/embed/ZPqifuQpDjw");
  });

  it("switches to the next and the previous project inside the open page", async () => {
    renderProjects();
    fireEvent.click(screen.getByRole("button", { name: /Swipegami.*watch and read/i }));
    const dialog = await screen.findByRole("dialog", { name: "Swipegami" });
    expect(within(dialog).getByRole("button", { name: /previous page/i })).toBeDisabled();

    fireEvent.click(within(dialog).getByRole("button", { name: "Windows 95 Blog" }));
    expect(await screen.findByRole("dialog", { name: "Windows 95 Blog" })).toBeInTheDocument();
    expect(document.querySelectorAll(".project-page video")).toHaveLength(1);

    fireEvent.keyDown(window, { key: "ArrowRight" });
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(await screen.findByRole("dialog", { name: "Mini Game" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "On to the skills" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /previous page/i }));
    expect(await screen.findByRole("dialog", { name: "KiberDrošs" })).toBeInTheDocument();
  });

  it("closes the story page when the visitor goes back", async () => {
    renderProjects();
    fireEvent.click(screen.getByRole("button", { name: /KiberDrošs.*watch and read/i }));
    await screen.findByRole("dialog", { name: "KiberDrošs" });

    act(() => window.history.back());

    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("opens the ad with sound when a frame is tapped and closes it again", async () => {
    renderProjects();

    fireEvent.click(screen.getByRole("button", { name: /Mini Game.*watch and read/i }));

    const dialog = await screen.findByRole("dialog", { name: "Mini Game" });
    const video = dialog.querySelector("video")!;
    expect(video).toHaveAttribute("src", "/project-videos/mini-game.mp4");
    expect(video).toHaveAttribute("controls");
    expect(video.muted).toBe(false);

    const pause = vi.spyOn(video, "pause");
    fireEvent.click(within(dialog).getByRole("button", { name: /close story/i }));
    // Sound stops at once; the dialog itself fades out over 0.2 s.
    expect(pause).toHaveBeenCalled();
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("stays open when a seek drag on the player ends over the backdrop", async () => {
    renderProjects();
    fireEvent.click(screen.getByRole("button", { name: /Swipegami.*watch and read/i }));
    const dialog = await screen.findByRole("dialog", { name: "Swipegami" });

    fireEvent.pointerDown(dialog.querySelector("video")!);
    fireEvent.click(dialog);
    // Longer than the 0.2 s exit fade, so a wrongly closed dialog would be gone by now.
    await act(() => new Promise((resolve) => setTimeout(resolve, 600)));

    expect(screen.getByRole("dialog", { name: "Swipegami" })).toBeInTheDocument();
  });

  it("closes when the backdrop itself is tapped", async () => {
    renderProjects();
    fireEvent.click(screen.getByRole("button", { name: /Swipegami.*watch and read/i }));
    const dialog = await screen.findByRole("dialog", { name: "Swipegami" });

    fireEvent.pointerDown(dialog);
    fireEvent.click(dialog);

    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });
});
